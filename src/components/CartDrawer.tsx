import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  Store,
  Truck,
  Sparkles,
  Flower2,
  BellRing,
  Clock,
  AlertCircle,
  Phone,
  Gift,
  Heart,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { calculateOrderTotals, useOrders } from '../context/OrderContext';
import { usePreferences } from '../context/PreferencesContext';
import { SEMEY_BRANCHES, formatPrice } from '../data/catalogData';
import { DeliveryMethod, OrderFormData, PaymentMethod } from '../types/catalog';
import { formatKzPhone, validateKzPhone } from '../utils/phoneUtils';

type DrawerStep = 'cart' | 'checkout' | 'success';

const SAVED_CONTACT_KEY = 'shynar_guest_contact_v1';
const LAST_ORDER_TS_KEY = 'shynar_last_order_ts_v1';

const loadSavedContact = (): { name: string; phone: string } => {
  try {
    const raw = localStorage.getItem(SAVED_CONTACT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { name?: string; phone?: string };
      return {
        name: parsed.name || '',
        phone: parsed.phone || '+7 ',
      };
    }
  } catch {
    // Ignore
  }
  return { name: '', phone: '+7 ' };
};

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const { placeOrder, activeCustomerOrder } = useOrders();
  const { lang, t } = usePreferences();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [lastOrderNumber, setLastOrderNumber] = useState<string>('');
  const [submittedBranch, setSubmittedBranch] = useState<string>(SEMEY_BRANCHES[0].address);
  const [submittedMethod, setSubmittedMethod] = useState<DeliveryMethod>('delivery');

  const [formData, setFormData] = useState<OrderFormData>(() => {
    const saved = loadSavedContact();
    return {
      name: saved.name,
      phone: saved.phone,
      branch: SEMEY_BRANCHES[0].address,
      deliveryMethod: 'delivery',
      paymentMethod: 'kaspi',
      isSurprise: false,
      recipientName: '',
      recipientPhone: '+7 ',
      deliveryAddress: '',
      deliveryTime: 'Как можно скорее (~45 мин)',
      cardMessage: '',
    };
  });

  const { subtotal, discount, total, pickupDiscountApplied } = calculateOrderTotals(
    items,
    formData.deliveryMethod
  );
  const phoneCheck = validateKzPhone(formData.phone);

  const handleClose = () => {
    closeCart();
    setSubmitError('');
    setTimeout(() => {
      if (step === 'success') {
        setStep('cart');
      }
    }, 300);
  };

  const handleProceedToCheckout = () => {
    setSubmitError('');
    setStep('checkout');
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || submitting) return;

    setPhoneTouched(true);

    const trimmedName = formData.name.trim();
    if (
      trimmedName.length < 2 ||
      !/[a-zA-Zа-яА-ЯёЁәіңғүұқөһӘІҢҒҮҰҚӨҺ]/.test(trimmedName)
    ) {
      setSubmitError(
        t(
          'Укажите ваше имя (минимум 2 буквы)',
          'Нақты атыңызды енгізіңіз (кемінде 2 әріп)'
        )
      );
      return;
    }

    if (!phoneCheck.valid) {
      setSubmitError(
        phoneCheck.error ||
          t(
            'Укажите действующий номер телефона Казахстана',
            'Қазақстанның жарамды телефон нөмірін енгізіңіз'
          )
      );
      return;
    }

    if (formData.deliveryMethod === 'delivery') {
      if (formData.isSurprise) {
        const recCheck = validateKzPhone(formData.recipientPhone);
        if (!recCheck.valid) {
          setSubmitError(
            t(
              'Для доставки-сюрприза укажите действующий номер получателя в Казахстане',
              'Тосынсый жеткізу үшін алушының дұрыс телефон нөмірін енгізіңіз'
            )
          );
          return;
        }
      } else if (formData.deliveryAddress.trim().length < 4) {
        setSubmitError(
          t(
            'Укажите адрес доставки в Семее (или включите галочку «Сюрприз»)',
            'Жеткізу мекенжайын көрсетіңіз (немесе «Тосынсый» белгісін қосыңыз)'
          )
        );
        return;
      }
    }

    try {
      const lastTs = Number(localStorage.getItem(LAST_ORDER_TS_KEY) || '0');
      if (Date.now() - lastTs < 20000) {
        const waitSec = Math.ceil((20000 - (Date.now() - lastTs)) / 1000);
        setSubmitError(
          t(
            `Предыдущий заказ уже отправлен. Подождите ${waitSec} сек.`,
            `Алдыңғы тапсырыс жіберілді. ${waitSec} сек. күтіңіз.`
          )
        );
        return;
      }
    } catch {
      // Ignore
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const created = await placeOrder(items, {
        ...formData,
        name: trimmedName,
        phone: phoneCheck.formatted,
      });

      try {
        localStorage.setItem(
          SAVED_CONTACT_KEY,
          JSON.stringify({ name: trimmedName, phone: phoneCheck.formatted })
        );
        localStorage.setItem(LAST_ORDER_TS_KEY, String(Date.now()));
      } catch {
        // Ignore
      }

      setSubmitting(false);
      setLastOrderNumber(created.orderNumber);
      setSubmittedBranch(formData.branch);
      setSubmittedMethod(formData.deliveryMethod);
      clearCart();
      setStep('success');
      setFormData((prev) => ({
        ...prev,
        name: trimmedName,
        phone: phoneCheck.formatted,
        cardMessage: '',
        deliveryAddress: '',
      }));
    } catch (err) {
      setSubmitting(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : t(
              'Ошибка связи с сервером салона. Попробуйте ещё раз.',
              'Салон серверімен байланыс қатесі. Қайталап көріңіз.'
            )
      );
    }
  };

  const liveStatus = activeCustomerOrder?.status ?? 'new';

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FAF7F5] dark:bg-[#120C0D] shadow-2xl flex flex-col border-l border-[#1C1415]/10 dark:border-white/10 transition-colors"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-white dark:bg-[#1D1315] border-b border-[#1C1415]/8 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    onClick={() => setStep('cart')}
                    aria-label="Назад"
                    className="p-1.5 rounded-xl hover:bg-[#FAF7F5] dark:hover:bg-white/10 text-[#1C1415] dark:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}
                <h2 className="text-xl font-extrabold text-[#1C1415] dark:text-white">
                  {step === 'cart' && t('Ваш заказ', 'Сіздің себетіңіз')}
                  {step === 'checkout' && t('Доставка и открытка', 'Жеткізу және ашықхат')}
                  {step === 'success' && `${t('Заказ', 'Тапсырыс')} ${lastOrderNumber}`}
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Закрыть"
                className="p-2 rounded-xl hover:bg-[#FAF7F5] dark:hover:bg-white/10 text-[#1C1415] dark:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                      <div className="w-16 h-16 rounded-2xl bg-[#9B1115]/10 dark:bg-[#F2C98A]/10 flex items-center justify-center">
                        <ShoppingBag className="w-7 h-7 text-[#9B1115] dark:text-[#F2C98A]" />
                      </div>
                      <div>
                        <p className="text-xl font-extrabold text-[#1C1415] dark:text-white">
                          {t('Корзина пока пуста', 'Себет әзірге бос')}
                        </p>
                        <p className="text-sm text-[#1C1415]/60 dark:text-white/60 mt-1">
                          {t(
                            'Выберите букет роз, авторскую композицию или комбо с бенто-тортом.',
                            'Каталогтан раушан букетін, авторлық композицияны немесе комбоны таңдаңыз.'
                          )}
                        </p>
                      </div>
                      <a
                        href="#catalog"
                        onClick={handleClose}
                        className="mt-2 px-6 py-3 rounded-xl bg-[#9B1115] text-white text-sm font-bold hover:bg-[#7A0C10] transition-colors"
                      >
                        {t('Перейти в каталог', 'Каталогқа өту')}
                      </a>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 bg-[#F2C98A]/25 border border-[#F2C98A]/60 text-[#1C1415] dark:text-[#F2C98A] px-4 py-3 rounded-2xl text-xs font-semibold">
                        <Sparkles className="w-4 h-4 text-[#9B1115] dark:text-[#F2C98A] shrink-0" />
                        {t(
                          'Фирменная открытка бесплатно! При самовывозе из салона — скидка 5%.',
                          'Фирмалық ашықхат тегін! Салоннан өзі алып кетуге — 5% жеңілдік.'
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {items.map((item) => {
                          const itemTitle =
                            lang === 'kz' && item.nameKz ? item.nameKz : item.name;
                          return (
                            <motion.div
                              key={item.cartKey}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: 40 }}
                              className="flex gap-3.5 bg-white dark:bg-[#1D1315] p-3.5 rounded-2xl border border-[#1C1415]/8 dark:border-white/10"
                            >
                              <img
                                src={item.image}
                                alt={itemTitle}
                                className="w-18 h-18 rounded-xl object-cover shrink-0"
                              />
                              <div className="flex-1 flex flex-col justify-between">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <h3 className="text-sm font-extrabold text-[#1C1415] dark:text-white leading-tight">
                                      {itemTitle}
                                    </h3>
                                    <p className="text-xs text-[#1C1415]/55 dark:text-white/55 mt-0.5">
                                      {item.volume ? `${item.volume} • ` : ''}
                                      <span className="text-[#9B1115] dark:text-[#F2C98A] font-bold">
                                        {formatPrice(item.price)}
                                      </span>
                                    </p>
                                    {item.addons && item.addons.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {item.addons.map((a) => (
                                          <span
                                            key={a.id}
                                            className="px-1.5 py-0.5 rounded bg-[#9B1115]/10 dark:bg-[#F2C98A]/15 text-[#9B1115] dark:text-[#F2C98A] text-[10px] font-bold"
                                          >
                                            + {lang === 'kz' ? a.shortNameKz : a.shortName}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                  <button
                                    onClick={() => removeFromCart(item.cartKey)}
                                    aria-label={`Удалить ${itemTitle}`}
                                    className="text-[#1C1415]/35 dark:text-white/35 hover:text-red-500 transition-colors p-1 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>

                                <div className="flex items-center justify-between mt-2">
                                  <div className="inline-flex items-center gap-2 bg-[#FAF7F5] dark:bg-[#120C0D] rounded-xl p-1 border border-[#1C1415]/8 dark:border-white/10">
                                    <button
                                      onClick={() =>
                                        updateQuantity(item.cartKey, item.quantity - 1)
                                      }
                                      aria-label="Уменьшить"
                                      className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-white/10 text-[#1C1415] dark:text-white transition-colors cursor-pointer"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="text-xs font-extrabold w-5 text-center text-[#1C1415] dark:text-white">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() =>
                                        updateQuantity(item.cartKey, item.quantity + 1)
                                      }
                                      aria-label="Увеличить"
                                      className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-white/10 text-[#1C1415] dark:text-white transition-colors cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <span className="text-sm font-extrabold text-[#1C1415] dark:text-white">
                                    {formatPrice(item.price * item.quantity)}
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                  {/* Delivery vs Pickup (-5%) */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1C1415]/60 dark:text-white/60 font-bold mb-2">
                      {t('Способ получения', 'Алу тәсілі')}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(
                        [
                          {
                            value: 'delivery',
                            label: t('Доставка 24/7', 'Жеткізу 24/7'),
                            icon: Truck,
                          },
                          {
                            value: 'pickup',
                            label: t('Самовывоз (-5%)', 'Өзі алу (-5%)'),
                            icon: Store,
                          },
                        ] as { value: DeliveryMethod; label: string; icon: typeof Store }[]
                      ).map((option) => {
                        const Icon = option.icon;
                        const active = formData.deliveryMethod === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                deliveryMethod: option.value,
                              }))
                            }
                            className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#9B1115] text-white border-[#9B1115]'
                                : 'bg-white dark:bg-[#1D1315] text-[#1C1415] dark:text-white border-[#1C1415]/10 dark:border-white/10 hover:border-[#9B1115]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Branch Selector */}
                  <div>
                    <label
                      htmlFor="order-branch"
                      className="block text-xs uppercase tracking-wider text-[#1C1415]/60 dark:text-white/60 font-bold mb-1.5"
                    >
                      {formData.deliveryMethod === 'pickup'
                        ? t('Салон для самовывоза (24/7)', 'Алып кететін салон (24/7)')
                        : t('Ближайший салон сборки букета', 'Жақын маңдағы салон')}
                    </label>
                    <select
                      id="order-branch"
                      value={formData.branch}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, branch: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1D1315] border border-[#1C1415]/12 dark:border-white/12 text-sm font-bold text-[#1C1415] dark:text-white focus:outline-none focus:border-[#9B1115]"
                    >
                      {SEMEY_BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.address}>
                          {lang === 'kz' ? branch.addressKz : branch.address}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Buyer Name & Verified KZ Phone */}
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label
                        htmlFor="order-name"
                        className="block text-xs uppercase tracking-wider text-[#1C1415]/60 dark:text-white/60 font-bold mb-1.5"
                      >
                        {t('Ваше имя (заказчик) *', 'Сіздің атыңыз (тапсырыс беруші) *')}
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        placeholder={t('Например, Данияр', 'Мысалы, Данияр')}
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          setSubmitError('');
                        }}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#1D1315] border border-[#1C1415]/12 dark:border-white/12 text-sm font-semibold text-[#1C1415] dark:text-white placeholder:text-[#1C1415]/40 dark:placeholder:text-white/35 focus:outline-none focus:border-[#9B1115]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs uppercase tracking-wider text-[#1C1415]/60 dark:text-white/60 font-bold mb-1.5"
                      >
                        {t(
                          'Ваш WhatsApp / телефон (пришлём фото букета) *',
                          'Сіздің WhatsApp / телефоныңыз (фото жібереміз) *'
                        )}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#9B1115] dark:text-[#F2C98A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          placeholder="+7 (708) 123-45-67"
                          value={formData.phone}
                          onBlur={() => setPhoneTouched(true)}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              phone: formatKzPhone(e.target.value),
                            }));
                            setSubmitError('');
                          }}
                          className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-[#1D1315] border text-sm font-bold text-[#1C1415] dark:text-white placeholder:text-[#1C1415]/40 dark:placeholder:text-white/35 focus:outline-none ${
                            phoneCheck.valid
                              ? 'border-emerald-600 dark:border-[#F2C98A]'
                              : phoneTouched && formData.phone.length > 3
                              ? 'border-red-400'
                              : 'border-[#1C1415]/12 dark:border-white/12 focus:border-[#9B1115]'
                          }`}
                        />
                      </div>

                      {phoneCheck.valid ? (
                        <p className="mt-1 text-xs font-bold text-emerald-700 dark:text-[#F2C98A] flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          {t(
                            `Номер проверен • оператор ${phoneCheck.operator}`,
                            `Нөмір тексерілді • оператор ${phoneCheck.operator}`
                          )}
                        </p>
                      ) : (
                        (phoneTouched || phoneCheck.digits.length === 11) &&
                        formData.phone.length > 3 &&
                        phoneCheck.error && (
                          <p className="mt-1 text-xs font-semibold text-red-500">
                            {phoneCheck.error}
                          </p>
                        )
                      )}
                    </div>
                  </div>

                  {/* Flower Delivery Specific: Surprise Toggle & Address/Recipient */}
                  {formData.deliveryMethod === 'delivery' && (
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1D1315] border border-[#9B1115]/15 dark:border-white/10 space-y-3">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.isSurprise}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              isSurprise: e.target.checked,
                            }))
                          }
                          className="mt-0.5 w-4 h-4 accent-[#9B1115]"
                        />
                        <span className="text-xs font-bold text-[#1C1415] dark:text-white leading-snug">
                          <Gift className="w-3.5 h-3.5 inline mr-1 text-[#9B1115] dark:text-[#F2C98A]" />
                          {t(
                            'Сюрприз — не знаю адрес, уточните у получателя по телефону',
                            'Тосынсый — мекенжайды алушыдан телефон арқылы нақтылаңыз'
                          )}
                        </span>
                      </label>

                      {!formData.isSurprise && (
                        <div>
                          <input
                            type="text"
                            required={!formData.isSurprise}
                            placeholder={t(
                              'Адрес в г. Семей (улица, дом, кв.) *',
                              'Семей қ. мекенжайы (көше, үй, пәтер) *'
                            )}
                            value={formData.deliveryAddress}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                deliveryAddress: e.target.value,
                              }))
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F5] dark:bg-[#120C0D] border border-[#1C1415]/10 dark:border-white/10 text-xs sm:text-sm font-semibold text-[#1C1415] dark:text-white focus:outline-none focus:border-[#9B1115]"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder={t(
                            formData.isSurprise ? 'Имя получателя *' : 'Имя получателя',
                            'Алушының аты'
                          )}
                          required={formData.isSurprise}
                          value={formData.recipientName}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              recipientName: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F5] dark:bg-[#120C0D] border border-[#1C1415]/10 dark:border-white/10 text-xs font-semibold text-[#1C1415] dark:text-white focus:outline-none focus:border-[#9B1115]"
                        />
                        <input
                          type="tel"
                          placeholder={t('Тел. получателя', 'Алушы телефоны')}
                          required={formData.isSurprise}
                          value={formData.recipientPhone}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              recipientPhone: formatKzPhone(e.target.value),
                            }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F5] dark:bg-[#120C0D] border border-[#1C1415]/10 dark:border-white/10 text-xs font-bold text-[#1C1415] dark:text-white focus:outline-none focus:border-[#9B1115]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Desired Time */}
                  <div>
                    <label
                      htmlFor="order-time"
                      className="block text-xs uppercase tracking-wider text-[#1C1415]/60 dark:text-white/60 font-bold mb-1.5"
                    >
                      {t('Когда доставить / подготовить букет', 'Қай уақытқа дайындау керек')}
                    </label>
                    <input
                      id="order-time"
                      type="text"
                      value={formData.deliveryTime}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, deliveryTime: e.target.value }))
                      }
                      placeholder={t(
                        'Например: Как можно скорее / Сегодня к 19:00',
                        'Мысалы: Тезірек / Бүгін сағат 19:00-ге'
                      )}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#1D1315] border border-[#1C1415]/12 dark:border-white/12 text-xs sm:text-sm font-semibold text-[#1C1415] dark:text-white focus:outline-none focus:border-[#9B1115]"
                    />
                  </div>

                  {/* Free Greeting Card Text */}
                  <div>
                    <label
                      htmlFor="order-card-msg"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#9B1115] dark:text-[#F2C98A] font-extrabold mb-1.5"
                    >
                      <Heart className="w-3.5 h-3.5" />
                      {t(
                        'Текст для открытки (бесплатно вложим в букет)',
                        'Ашықхат мәтіні (букетке тегін саламыз)'
                      )}
                    </label>
                    <textarea
                      id="order-card-msg"
                      rows={2}
                      placeholder={t(
                        'Напишите тёплые слова для получателя (или оставьте пустым)...',
                        'Алушыға арналған жылы лебізіңізді жазыңыз...'
                      )}
                      value={formData.cardMessage}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, cardMessage: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#1D1315] border border-[#9B1115]/20 dark:border-white/12 text-sm text-[#1C1415] dark:text-white placeholder:text-[#1C1415]/40 dark:placeholder:text-white/35 focus:outline-none focus:border-[#9B1115] resize-none"
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1C1415]/60 dark:text-white/60 font-bold mb-1.5">
                      {t('Способ оплаты', 'Төлем тәсілі')}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { value: 'kaspi', label: t('Kaspi QR / Счёт', 'Kaspi QR') },
                          { value: 'kaspi_red', label: 'Kaspi Red' },
                          { value: 'card', label: t('Банк. картой', 'Картамен') },
                          { value: 'cash', label: t('Наличные', 'Қолма-қол') },
                        ] as { value: PaymentMethod; label: string }[]
                      ).map((opt) => {
                        const active = formData.paymentMethod === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                paymentMethod: opt.value,
                              }))
                            }
                            className={`py-2.5 px-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#1C1415] dark:bg-[#F2C98A] text-white dark:text-[#1C1415] border-[#1C1415] dark:border-[#F2C98A]'
                                : 'bg-white dark:bg-[#1D1315] text-[#1C1415]/75 dark:text-white/75 border-[#1C1415]/10 dark:border-white/10 hover:border-[#9B1115]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}
                </form>
              )}

              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-8 space-y-5"
                >
                  <div className="w-18 h-18 rounded-full bg-[#9B1115]/15 dark:bg-[#F2C98A]/15 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9 text-[#9B1115] dark:text-[#F2C98A]" />
                  </div>

                  <div className="space-y-1.5">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#9B1115] text-[#F2C98A] text-xs font-extrabold">
                      {t('Номер заказа:', 'Тапсырыс нөмірі:')} {lastOrderNumber}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#1C1415] dark:text-white pt-1">
                      {t('Заказ передан флористу!', 'Тапсырыс флористке жіберілді!')}
                    </h3>
                    <p className="text-sm text-[#1C1415]/75 dark:text-white/75 max-w-xs mx-auto leading-relaxed">
                      {submittedMethod === 'pickup'
                        ? t(
                            `Салон ${submittedBranch} уже начал подготовку вашего букета.`,
                            `${submittedBranch} салоны букетіңізді дайындауды бастады.`
                          )
                        : t(
                            `Флорист салона (${submittedBranch}) соберёт букет и пришлёт фото в WhatsApp перед отправкой.`,
                            `Салон флористі (${submittedBranch}) букетті жинап, жіберер алдында WhatsApp-қа фотосын жолдайды.`
                          )}
                    </p>
                  </div>

                  {/* Live Real-time Order Status Tracker */}
                  <div className="w-full bg-white dark:bg-[#1D1315] rounded-2xl p-4 border border-[#1C1415]/10 dark:border-white/10 text-left space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#1C1415]/55 dark:text-white/55">
                      {t('Живой статус сборки букета:', 'Букеттің дайындалу күйі:')}
                    </p>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#9B1115] dark:text-[#F2C98A]" />
                        <span className="text-xs font-bold text-[#1C1415] dark:text-white">
                          1. {t('Поступил в салон', 'Салонға түсті')} ({submittedBranch})
                        </span>
                      </div>
                      <div
                        className={`flex items-center gap-2.5 ${
                          liveStatus === 'preparing' ||
                          liveStatus === 'ready' ||
                          liveStatus === 'completed'
                            ? 'text-[#9B1115] dark:text-[#F2C98A]'
                            : 'text-[#1C1415]/35 dark:text-white/30'
                        }`}
                      >
                        <Flower2 className="w-4 h-4" />
                        <span className="text-xs font-bold">
                          2. {t('Флорист собирает букет и открытку', 'Флорист букетті жинап жатыр')}
                        </span>
                      </div>
                      <div
                        className={`flex items-center gap-2.5 ${
                          liveStatus === 'ready' || liveStatus === 'completed'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-[#1C1415]/35 dark:text-white/30'
                        }`}
                      >
                        <BellRing className="w-4 h-4" />
                        <span className="text-xs font-extrabold">
                          3. {t('Букет собран / Передан курьеру!', 'Букет дайын / Курьерге берілді!')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full pt-2">
                    <button
                      onClick={handleClose}
                      className="w-full py-3.5 px-5 rounded-xl bg-[#9B1115] text-white text-xs sm:text-sm font-bold hover:bg-[#7A0C10] transition-colors cursor-pointer"
                    >
                      {t('Вернуться в каталог', 'Каталогқа оралу')}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {step === 'cart' && items.length > 0 && (
              <div className="p-6 bg-white dark:bg-[#1D1315] border-t border-[#1C1415]/8 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1C1415]/70 dark:text-white/70">
                    {t('Сумма букетов', 'Жалпы сомасы')}
                  </span>
                  <span className="text-2xl font-extrabold text-[#1C1415] dark:text-white">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleProceedToCheckout}
                  className="w-full py-4 rounded-xl bg-[#9B1115] text-white text-sm font-bold hover:bg-[#7A0C10] transition-colors shadow-lg cursor-pointer"
                >
                  {t('Перейти к оформлению', 'Тапсырыс беру')}
                </motion.button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="p-6 bg-white dark:bg-[#1D1315] border-t border-[#1C1415]/8 dark:border-white/10 space-y-3">
                {pickupDiscountApplied && (
                  <div className="flex items-center justify-between text-xs font-bold text-[#9B1115] dark:text-[#F2C98A]">
                    <span>{t('Скидка за самовывоз (-5%)', 'Өзі алып кету жеңілдігі (-5%)')}</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1C1415]/70 dark:text-white/70">
                    {t('Итого к оплате', 'Төленетін сома')}
                  </span>
                  <div className="text-right">
                    {discount > 0 && (
                      <span className="text-xs line-through text-[#1C1415]/40 dark:text-white/40 mr-2">
                        {formatPrice(subtotal)}
                      </span>
                    )}
                    <span className="text-2xl font-extrabold text-[#1C1415] dark:text-white">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={submitting}
                  type="submit"
                  form="checkout-form"
                  className="w-full py-4 rounded-xl bg-[#9B1115] text-white text-sm font-extrabold hover:bg-[#7A0C10] transition-colors shadow-lg cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? t('Отправка флористу...', 'Жіберілуде...')
                    : t('Отправить заказ в салон', 'Тапсырысты растау')}
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
