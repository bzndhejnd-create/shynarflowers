import {
  DeliveryMethod,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
  SupabaseConfig,
  TelegramConfig,
} from '../types';

const SUPABASE_STORAGE_KEY = 'shynar_supabase_config_v1';
const DEFAULT_SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://gbsrcaypfidaykzufmma.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_hUEsO7Lh76Z79MqBAYKJkQ_y-wxm5Z0';
const TG_STORAGE_KEY = 'shynar_florist_tg_config_v1';
const LOCAL_CACHE_KEY = 'shynar_florist_orders_cache_v1';

export type SyncBackendMode = 'supabase' | 'offline';

export const getSupabaseConfig = (): SupabaseConfig | null => {
  try {
    const raw = localStorage.getItem(SUPABASE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SupabaseConfig;
      if (parsed.url && parsed.anonKey) {
        return {
          url: parsed.url.trim().replace(/^["']+|["']+$/g, '').replace(/\/$/, ''),
          anonKey: parsed.anonKey.trim().replace(/^["']+|["']+$/g, ''),
        };
      }
    }
  } catch {
    // Ignore
  }
  return {
    url: DEFAULT_SUPABASE_URL.trim().replace(/\/$/, ''),
    anonKey: DEFAULT_SUPABASE_ANON_KEY.trim(),
  };
};

export const saveSupabaseConfig = (config: SupabaseConfig | null): void => {
  try {
    if (!config || !config.url.trim() || !config.anonKey.trim()) {
      localStorage.removeItem(SUPABASE_STORAGE_KEY);
    } else {
      localStorage.setItem(
        SUPABASE_STORAGE_KEY,
        JSON.stringify({
          url: config.url.trim().replace(/\/$/, ''),
          anonKey: config.anonKey.trim(),
        })
      );
    }
  } catch {
    // Ignore
  }
};

export const buildSupabaseHeaders = (
  anonKey: string,
  extra?: Record<string, string>
): Record<string, string> => {
  const headers: Record<string, string> = {
    apikey: anonKey,
    ...extra,
  };
  if (anonKey.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${anonKey}`;
  }
  return headers;
};

interface SupabaseOrderRow {
  id: string;
  order_number: string;
  created_at: string;
  status: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  customer_name: string;
  customer_phone: string;
  delivery_method: DeliveryMethod;
  payment_method: PaymentMethod;
  branch: string;
  comment: string;
  telegram_sent: boolean;
}

const rowToOrder = (r: SupabaseOrderRow): Order => ({
  id: r.id,
  orderNumber: r.order_number,
  createdAt: r.created_at,
  status: r.status as OrderStatus,
  items: Array.isArray(r.items) ? r.items : [],
  subtotal: r.subtotal,
  discount: r.discount,
  total: r.total,
  customerName: r.customer_name,
  customerPhone: r.customer_phone,
  deliveryMethod: r.delivery_method,
  paymentMethod: r.payment_method,
  branch: r.branch,
  comment: r.comment || '',
  telegramSent: r.telegram_sent,
});

export const loadCachedOrders = (): Order[] => {
  try {
    const saved = localStorage.getItem(LOCAL_CACHE_KEY);
    if (saved) return JSON.parse(saved) as Order[];
  } catch {
    // Ignore
  }
  return [];
};

export const saveCachedOrders = (orders: Order[]): void => {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore
  }
};

export const fetchFloristOrders = async (): Promise<{
  mode: SyncBackendMode;
  orders: Order[];
}> => {
  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const res = await fetch(
        `${sb.url}/rest/v1/orders?select=*&id=like.shn-*&order=created_at.desc&limit=250`,
        {
          headers: buildSupabaseHeaders(sb.anonKey),
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as SupabaseOrderRow[];
        const mapped = rows
          .filter((r) => r.status !== 'system_config' && r.status !== 'customer_profile')
          .map(rowToOrder);
        saveCachedOrders(mapped);
        return { mode: 'supabase', orders: mapped };
      }
    } catch {
      // Fallback
    }
  }

  return { mode: 'offline', orders: loadCachedOrders() };
};

export const updateFloristOrderStatus = async (
  orderId: string,
  status: OrderStatus,
  currentOrders: Order[]
): Promise<Order[]> => {
  const nextLocal = currentOrders.map((o) =>
    o.id === orderId ? { ...o, status } : o
  );
  saveCachedOrders(nextLocal);

  const sb = getSupabaseConfig();
  if (sb) {
    try {
      await fetch(
        `${sb.url}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}`,
        {
          method: 'PATCH',
          headers: buildSupabaseHeaders(sb.anonKey, {
            'Content-Type': 'application/json',
          }),
          body: JSON.stringify({ status }),
        }
      );
    } catch {
      // Fallback
    }
  }

  return nextLocal;
};

export const clearArchivedOrders = async (
  currentOrders: Order[],
  branchFilter?: string
): Promise<Order[]> => {
  const shouldKeep = (o: Order) => {
    const isArchived = o.status === 'completed' || o.status === 'cancelled';
    if (!isArchived) return true;
    if (branchFilter && branchFilter !== 'ALL') {
      return o.branch !== branchFilter;
    }
    return false;
  };

  const remaining = currentOrders.filter(shouldKeep);
  saveCachedOrders(remaining);

  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const branchParam =
        branchFilter && branchFilter !== 'ALL'
          ? `&branch=eq.${encodeURIComponent(branchFilter)}`
          : '';
      await fetch(
        `${sb.url}/rest/v1/orders?id=like.shn-*&status=in.(completed,cancelled)${branchParam}`,
        {
          method: 'DELETE',
          headers: buildSupabaseHeaders(sb.anonKey),
        }
      );
    } catch {
      // Fallback
    }
  }

  return remaining;
};

export const getTelegramConfig = (): TelegramConfig => {
  try {
    const raw = localStorage.getItem(TG_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as TelegramConfig;
  } catch {
    // Ignore
  }
  return { botToken: '', chatId: '', enabled: false };
};

export const saveTelegramConfig = (config: TelegramConfig): void => {
  try {
    localStorage.setItem(TG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore
  }
};

export const detectTelegramChatId = async (
  botToken: string
): Promise<{ ok: boolean; chatId?: string; chatTitle?: string; error?: string }> => {
  const clean = botToken.trim();
  if (!clean) return { ok: false, error: 'Введите токен бота от @BotFather' };

  try {
    const res = await fetch(`https://api.telegram.org/bot${clean}/getUpdates?limit=10`);
    const data = (await res.json()) as {
      ok?: boolean;
      description?: string;
      result?: Array<{
        message?: { chat?: { id: number; title?: string; first_name?: string; username?: string } };
        my_chat_member?: { chat?: { id: number; title?: string; first_name?: string; username?: string } };
      }>;
    };
    if (!data.ok) return { ok: false, error: data.description || 'Неверный токен бота' };

    const updates = data.result ?? [];
    for (let i = updates.length - 1; i >= 0; i--) {
      const chat = updates[i].message?.chat ?? updates[i].my_chat_member?.chat;
      if (chat?.id) {
        return {
          ok: true,
          chatId: String(chat.id),
          chatTitle: chat.title || chat.first_name || chat.username || String(chat.id),
        };
      }
    }
    return {
      ok: false,
      error: 'Напишите вашему боту /start в Telegram и снова нажмите «Найти Chat ID».',
    };
  } catch {
    return { ok: false, error: 'Ошибка соединения с Telegram API' };
  }
};

export const sendOrderTelegramAlert = async (
  order: Order,
  cfg?: TelegramConfig
): Promise<{ ok: boolean; error?: string }> => {
  const config = cfg ?? getTelegramConfig();
  if (!config.enabled || !config.botToken.trim() || !config.chatId.trim()) {
    return { ok: false, error: 'Telegram-бот не включён' };
  }

  const lines = [
    `🌹 <b>ЗАКАЗ ${order.orderNumber} — SHYNAR FLOWERS</b>`,
    `📍 Салон: ${order.branch}`,
    `🚚 Получение: ${order.deliveryMethod === 'delivery' ? 'Доставка 24/7' : 'Самовывоз (-5%)'}`,
    '',
    ...order.items.map((i) => {
      const addonsText =
        i.addons && i.addons.length > 0
          ? ` [+ ${i.addons.map((a) => a.name).join(', ')}]`
          : '';
      return `• ${i.name}${i.volume ? ` (${i.volume})` : ''}${addonsText} × ${
        i.quantity
      } — <b>${(i.price * i.quantity).toLocaleString('ru-RU')} ₸</b>`;
    }),
    '',
    `💰 <b>Итого: ${order.total.toLocaleString('ru-RU')} ₸</b>`,
    `👤 Заказчик: ${order.customerName} (${order.customerPhone})`,
    order.comment ? `📝 ${order.comment}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${config.botToken.trim()}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: config.chatId.trim(),
          text: lines,
          parse_mode: 'HTML',
        }),
      }
    );
    const data = (await res.json()) as { ok?: boolean; description?: string };
    return data.ok ? { ok: true } : { ok: false, error: data.description };
  } catch {
    return { ok: false, error: 'Ошибка отправки в Telegram' };
  }
};

export const playFloristChime = (): void => {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.13);
      gain.gain.setValueAtTime(0.001, now + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.24, now + idx * 0.13 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.13 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.13);
      osc.stop(now + idx * 0.13 + 0.56);
    });
  } catch {
    // Ignore audio block before user gesture
  }
};
