import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BellRing, Flower2, Clock, CheckCircle2, X } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { usePreferences } from '../context/PreferencesContext';
import { OrderStatus } from '../types/catalog';

export const ActiveOrderWidget: React.FC = () => {
  const { activeCustomerOrder, dismissActiveCustomerOrder } = useOrders();
  const { t } = usePreferences();

  if (!activeCustomerOrder) return null;

  const statusMeta: Record<
    OrderStatus,
    { label: string; sub: string; bg: string; text: string; icon: typeof Clock }
  > = {
    new: {
      label: t('Заказ поступил в салон', 'Тапсырыс салонға түсті'),
      sub: t('Ожидает подтверждения флориста', 'Флористің растауын күтуде'),
      bg: 'bg-[#1C1415]',
      text: 'text-white',
      icon: Clock,
    },
    preparing: {
      label: t('Флорист собирает ваш букет', 'Флорист букетіңізді жинауда'),
      sub: t('Отправим фото букета в WhatsApp перед доставкой', 'Жіберер алдында WhatsApp-қа фото жолдаймыз'),
      bg: 'bg-[#9B1115]',
      text: 'text-white',
      icon: Flower2,
    },
    ready: {
      label: t('Букет готов / Передан курьеру!', 'Букет дайын / Курьерге берілді!'),
      sub: t('Ожидайте доставку или заберите в салоне', 'Курьерді күтіңіз немесе салоннан алыңыз'),
      bg: 'bg-[#F2C98A]',
      text: 'text-[#1C1415]',
      icon: BellRing,
    },
    completed: {
      label: t('Букет вручён!', 'Букет табысталды!'),
      sub: t('Спасибо, что выбрали SHYNAR FLOWERS', 'SHYNAR FLOWERS таңдағаныңызға рахмет!'),
      bg: 'bg-[#7A0C10]',
      text: 'text-white',
      icon: CheckCircle2,
    },
    cancelled: {
      label: t('Заказ отменён', 'Тапсырыс тоқтатылды'),
      sub: t('Свяжитесь с салоном при необходимости', 'Қажет болса, салонға хабарласыңыз'),
      bg: 'bg-red-700',
      text: 'text-white',
      icon: X,
    },
  };

  const meta = statusMeta[activeCustomerOrder.status];
  const Icon = meta.icon;

  return (
    <AnimatePresence>
      <motion.div
        key={activeCustomerOrder.id + activeCustomerOrder.status}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24 }}
        className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-40 rounded-2xl p-4 shadow-2xl border border-white/15 ${meta.bg} ${meta.text}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider opacity-85">
                  {activeCustomerOrder.orderNumber}
                </span>
                <span className="text-[11px] opacity-75">
                  • {activeCustomerOrder.branch}
                </span>
              </div>
              <p className="text-sm font-extrabold leading-snug mt-0.5">{meta.label}</p>
              <p className="text-xs opacity-85">{meta.sub}</p>
            </div>
          </div>

          <button
            onClick={dismissActiveCustomerOrder}
            aria-label="Скрыть"
            className="p-1.5 rounded-lg hover:bg-black/15 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {activeCustomerOrder.status !== 'cancelled' && (
          <div className="grid grid-cols-3 gap-1.5 mt-3">
            {(['new', 'preparing', 'ready'] as const).map((stepKey, idx) => {
              const orderRank =
                activeCustomerOrder.status === 'new'
                  ? 0
                  : activeCustomerOrder.status === 'preparing'
                  ? 1
                  : 2;
              const reached = idx <= orderRank;
              return (
                <div
                  key={stepKey}
                  className={`h-1.5 rounded-full transition-all ${
                    reached
                      ? activeCustomerOrder.status === 'ready'
                        ? 'bg-[#9B1115]'
                        : 'bg-[#F2C98A]'
                      : 'bg-white/20'
                  }`}
                />
              );
            })}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
