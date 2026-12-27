import React from 'react';
import { X, Printer, Heart } from 'lucide-react';
import { Order, PaymentMethod, SHYNAR_PHONE, formatPrice } from '../types';

interface ReceiptPrintModalProps {
  order: Order | null;
  onClose: () => void;
}

const PAYMENT_NAMES: Record<PaymentMethod, string> = {
  kaspi: 'Kaspi QR / Счёт',
  kaspi_red: 'Kaspi Red (рассрочка)',
  card: 'Банковская карта',
  cash: 'Наличные',
};

const extractGreetingCardMessage = (comment: string): string | null => {
  const match = comment.match(/💌\s*Открытка:\s*«([\s\S]*?)»/);
  return match ? match[1].trim() : null;
};

export const ReceiptPrintModal: React.FC<ReceiptPrintModalProps> = ({
  order,
  onClose,
}) => {
  if (!order) return null;

  const dateStr = new Date(order.createdAt).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const cardText = extractGreetingCardMessage(order.comment || '');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm print:bg-white print:p-0">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-[#1C1415]/10 overflow-hidden max-h-[92vh] flex flex-col print:max-h-none print:shadow-none print:border-0 print:rounded-none print:max-w-none">
        {/* Modal Controls (hidden on print) */}
        <div className="px-5 py-4 bg-[#9B1115] text-white flex items-center justify-between print:hidden">
          <span className="text-sm font-extrabold">
            Чек заказа и карточка открытки
          </span>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Thermal Receipt + Detachable Greeting Card Body */}
        <div className="p-6 overflow-y-auto font-mono text-xs text-[#1C1415] space-y-3 print:p-2 print:overflow-visible">
          <div className="text-center border-b border-dashed border-[#1C1415]/30 pb-3 space-y-0.5">
            <p className="text-base font-extrabold tracking-widest">SHYNAR FLOWERS</p>
            <p className="text-[11px]">г. Семей, {order.branch}</p>
            <p className="text-[11px]">Тел: {SHYNAR_PHONE} • 24/7</p>
          </div>

          <div className="border-b border-dashed border-[#1C1415]/30 pb-3 space-y-1">
            <div className="flex justify-between">
              <span>ЗАКАЗ:</span>
              <span className="font-extrabold text-sm">{order.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>ДАТА:</span>
              <span>{dateStr}</span>
            </div>
            <div className="flex justify-between">
              <span>ТИП:</span>
              <span className="font-bold">
                {order.deliveryMethod === 'delivery' ? 'ДОСТАВКА КУРЬЕРОМ' : 'САМОВЫВОЗ'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>ОПЛАТА:</span>
              <span>{PAYMENT_NAMES[order.paymentMethod]}</span>
            </div>
          </div>

          <div className="border-b border-dashed border-[#1C1415]/30 pb-3 space-y-2">
            {order.items.map((item) => (
              <div key={item.cartKey}>
                <div className="font-bold">
                  {item.name} {item.volume ? `(${item.volume})` : ''}
                </div>
                {item.addons && item.addons.length > 0 && (
                  <div className="text-[11px] text-[#1C1415]/75">
                    + {item.addons.map((a) => a.name).join(', ')}
                  </div>
                )}
                <div className="flex justify-between text-[#1C1415]/80">
                  <span>
                    {item.quantity} x {formatPrice(item.price)}
                  </span>
                  <span className="font-bold">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-b border-dashed border-[#1C1415]/30 pb-3 space-y-1">
            {order.discount > 0 && (
              <div className="flex justify-between">
                <span>СКИДКА САМОВЫВОЗ (-5%):</span>
                <span>-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-extrabold">
              <span>ИТОГО:</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>

          <div className="space-y-1 text-[11px]">
            <div>ЗАКАЗЧИК: {order.customerName}</div>
            <div>ТЕЛ ЗАКАЗЧИКА: {order.customerPhone}</div>
            {order.comment && <div className="pt-1">ДЕТАЛИ: {order.comment}</div>}
          </div>

          {/* Detachable Greeting Card Slip if Customer Wrote a Wish */}
          {cardText && (
            <div className="mt-4 pt-4 border-t-2 border-dashed border-[#9B1115]/45">
              <div className="rounded-2xl border border-[#9B1115]/30 p-4 text-center space-y-2 bg-[#FAF7F5] print:bg-white">
                <p className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#9B1115] flex items-center justify-center gap-1">
                  <Heart className="w-3 h-3" />
                  ✂ Открытка в букет • SHYNAR FLOWERS
                </p>
                <p className="font-editorial text-lg italic leading-snug text-[#1C1415]">
                  «{cardText}»
                </p>
              </div>
            </div>
          )}

          <p className="text-center text-[10px] pt-2 text-[#1C1415]/60">
            SHYNAR FLOWERS • С любовью в каждом лепестке
          </p>
        </div>

        {/* Action Buttons (hidden on print) */}
        <div className="p-4 bg-[#FAF7F5] border-t border-[#1C1415]/8 flex gap-2 print:hidden">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-white border border-[#1C1415]/12 text-xs font-bold cursor-pointer"
          >
            Закрыть
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 py-2.5 rounded-xl bg-[#9B1115] hover:bg-[#7A0C10] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#F2C98A]" />
            Печать чека / открытки
          </button>
        </div>
      </div>
    </div>
  );
};
