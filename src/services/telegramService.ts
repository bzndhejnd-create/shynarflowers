import { Order, PaymentMethod, TelegramConfig } from '../types/catalog';

const TG_STORAGE_KEY = 'shynar_telegram_config_v1';

export const getTelegramConfig = (): TelegramConfig => {
  try {
    const raw = localStorage.getItem(TG_STORAGE_KEY);
    if (!raw) {
      return { botToken: '', chatId: '', enabled: false };
    }
    return JSON.parse(raw) as TelegramConfig;
  } catch {
    return { botToken: '', chatId: '', enabled: false };
  }
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  kaspi: 'Kaspi QR / Удалённый счёт Kaspi',
  kaspi_red: 'Kaspi Red (рассрочка)',
  card: 'Банковской картой',
  cash: 'Наличными курьеру / в салоне',
};

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export const formatOrderTelegramHtml = (order: Order): string => {
  const deliveryLine =
    order.deliveryMethod === 'pickup'
      ? `🛍 <b>Получение:</b> Самовывоз (-5%)\n📍 <b>Салон:</b> г. Семей, ${escapeHtml(order.branch)}`
      : `🚚 <b>Получение:</b> Доставка курьером 24/7\n📍 <b>Салон сборки:</b> ${escapeHtml(order.branch)}`;

  const itemsLines = order.items
    .map((item) => {
      const vol = item.volume ? ` (${escapeHtml(item.volume)})` : '';
      const addonsStr =
        item.addons && item.addons.length > 0
          ? ` [+ ${escapeHtml(item.addons.map((a) => a.name).join(', '))}]`
          : '';
      const lineTotal = (item.price * item.quantity).toLocaleString('ru-RU');
      return `• ${escapeHtml(item.name)}${vol}${addonsStr} × ${item.quantity} — <b>${lineTotal} ₸</b>`;
    })
    .join('\n');

  const discountLine =
    order.discount > 0
      ? `\n🎁 <b>Скидка за самовывоз (-5%):</b> -${order.discount.toLocaleString('ru-RU')} ₸`
      : '';

  const commentLine = order.comment.trim()
    ? `\n📝 <b>Детали доставки и открытка:</b>\n${escapeHtml(order.comment.trim())}`
    : '';

  const timeStr = new Date(order.createdAt).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return [
    `🌹 <b>НОВЫЙ ЗАКАЗ ${escapeHtml(order.orderNumber)} — SHYNAR FLOWERS</b>`,
    `🕒 Время: ${timeStr}`,
    '',
    deliveryLine,
    `💳 <b>Оплата:</b> ${PAYMENT_LABELS[order.paymentMethod]}`,
    '',
    `💐 <b>Состав заказа:</b>`,
    itemsLines,
    discountLine,
    `💰 <b>ИТОГО К ОПЛАТЕ: ${order.total.toLocaleString('ru-RU')} ₸</b>`,
    '',
    `👤 <b>Заказчик:</b> ${escapeHtml(order.customerName)}`,
    `📞 <b>Телефон:</b> ${escapeHtml(order.customerPhone)}${commentLine}`,
  ]
    .filter((line) => line !== '')
    .join('\n');
};

export const sendOrderToTelegram = async (
  order: Order,
  overrideConfig?: TelegramConfig
): Promise<{ ok: boolean; error?: string }> => {
  const config = overrideConfig ?? getTelegramConfig();
  const text = formatOrderTelegramHtml(order);

  try {
    const apiRes = await fetch('/api/telegram-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        botToken: config.enabled && config.botToken ? config.botToken.trim() : undefined,
        chatId: config.enabled && config.chatId ? config.chatId.trim() : undefined,
      }),
    });

    const contentType = apiRes.headers.get('content-type') ?? '';
    if (apiRes.ok && contentType.includes('application/json')) {
      const data = (await apiRes.json()) as { ok?: boolean; error?: string };
      if (data.ok) return { ok: true };
    }
  } catch {
    // Fallback
  }

  if (!config.enabled || !config.botToken.trim() || !config.chatId.trim()) {
    return { ok: false, error: 'Telegram-бот не настроен' };
  }

  try {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${config.botToken.trim()}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: config.chatId.trim(),
          text,
          parse_mode: 'HTML',
        }),
      }
    );
    const data = (await tgRes.json()) as { ok?: boolean; description?: string };
    return data.ok
      ? { ok: true }
      : { ok: false, error: data.description ?? 'Ошибка Telegram API' };
  } catch {
    return { ok: false, error: 'Не удалось подключиться к Telegram API' };
  }
};
