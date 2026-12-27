import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Store,
  Truck,
  Phone,
  Camera,
  Clock,
  CheckCircle2,
  Flower2,
  BellRing,
  Settings,
  XCircle,
  Sparkles,
  Trash2,
  CreditCard,
  LogOut,
  BarChart3,
  LayoutGrid,
  History,
  RefreshCw,
  Printer,
  Search,
  KeyRound,
  MapPin,
  Heart,
  Gift,
} from 'lucide-react';
import {
  Order,
  OrderStatus,
  PaymentMethod,
  SEMEY_BRANCHES,
  StaffSession,
  formatPrice,
} from './types';
import {
  SyncBackendMode,
  clearArchivedOrders,
  fetchFloristOrders,
  playFloristChime,
  sendOrderTelegramAlert,
  updateFloristOrderStatus,
} from './services/floristApi';
import { StaffLogin } from './components/StaffLogin';
import { IntegrationsModal } from './components/IntegrationsModal';
import { ReceiptPrintModal } from './components/ReceiptPrintModal';
import { PinManagementPanel } from './components/PinManagementPanel';

const SESSION_KEY = 'shynar_florist_prod_session_v1';
const SOUND_KEY = 'shynar_florist_sound_enabled_v1';

const PAYMENT_BADGES: Record<PaymentMethod, string> = {
  kaspi: 'Kaspi QR / Счёт',
  kaspi_red: 'Kaspi Red',
  card: 'Картой',
  cash: 'Наличные',
};

const formatTime = (iso: string): string => {
  try {
    return new Date(iso).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

const isSameLocalDay = (iso: string, refDate: Date): boolean => {
  const d = new Date(iso);
  return (
    d.getFullYear() === refDate.getFullYear() &&
    d.getMonth() === refDate.getMonth() &&
    d.getDate() === refDate.getDate()
  );
};

const getMinutesElapsed = (iso: string, nowMs: number): number => {
  const diff = Math.max(0, nowMs - new Date(iso).getTime());
  return Math.floor(diff / 60000);
};

const buildWhatsAppPhotoLink = (order: Order): string => {
  const digits = order.customerPhone.replace(/\D/g, '');
  const normalized =
    digits.startsWith('8') && digits.length === 11
      ? `7${digits.slice(1)}`
      : digits.startsWith('7')
      ? digits
      : `7${digits}`;

  const msg =
    order.status === 'ready' || order.status === 'preparing'
      ? `Здравствуйте, ${order.customerName}! Ваш букет по заказу ${order.orderNumber} в SHYNAR FLOWERS (${order.branch}) собран 🌹 Отправляем фото перед доставкой:`
      : `Здравствуйте, ${order.customerName}! Ваш заказ ${order.orderNumber} в SHYNAR FLOWERS принят флористом в сборку 🌹`;

  return `https://wa.me/${normalized}?text=${encodeURIComponent(msg)}`;
};

const parseFlowerComment = (comment: string) => {
  const cardMatch = comment.match(/💌\s*Открытка:\s*«([\s\S]*?)»/);
  const isSurprise = comment.includes('🎁 СЮРПРИЗ');
  const withoutCard = comment.replace(/\s*\|\s*💌\s*Открытка:\s*«[\s\S]*?»/, '').replace(/^💌\s*Открытка:\s*«[\s\S]*?»$/, '').trim();
  return {
    cardMessage: cardMatch ? cardMatch[1].trim() : null,
    isSurprise,
    deliveryDetails: withoutCard,
  };
};

const OrderCard: React.FC<{
  order: Order;
  nowMs: number;
  showBranchTag: boolean;
  onStatusChange: (id: string, status: OrderStatus) => void;
  onPrint: (order: Order) => void;
}> = ({ order, nowMs, showBranchTag, onStatusChange, onPrint }) => {
  const [confirmCancel, setConfirmCancel] = useState(false);
  const mins = getMinutesElapsed(order.createdAt, nowMs);
  const isUrgent =
    (order.status === 'new' || order.status === 'preparing') && mins >= 20;
  const parsed = parseFlowerComment(order.comment || '');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className={`rounded-2xl bg-white border p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-4 ${
        order.status === 'new'
          ? 'border-[#9B1115] ring-2 ring-[#9B1115]/20'
          : order.status === 'ready'
          ? 'border-emerald-500/45'
          : 'border-[#1C1415]/10'
      }`}
    >
      <div className="space-y-3">
        {/* Ticket Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold text-[#1C1415]">
              {order.orderNumber}
            </span>
            {order.status === 'new' && (
              <span className="px-2 py-0.5 rounded-full bg-[#9B1115] text-[#F2C98A] text-[10px] font-extrabold uppercase tracking-wider animate-pulse">
                Новый букет
              </span>
            )}
            {parsed.isSurprise && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                <Gift className="w-3 h-3" />
                Сюрприз
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPrint(order)}
              title="Печать чека и текста открытки"
              className="p-1.5 rounded-lg bg-[#FAF7F5] hover:bg-[#9B1115] text-[#1C1415]/70 hover:text-white border border-[#1C1415]/8 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-bold ${
                isUrgent
                  ? 'bg-red-100 text-red-700'
                  : 'bg-[#FAF7F5] text-[#1C1415]/65'
              }`}
            >
              <Clock className="w-3 h-3" />
              {mins === 0 ? 'только что' : `${mins} мин`} ({formatTime(order.createdAt)})
            </span>
          </div>
        </div>

        {/* Fulfillment + Salon + Payment */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold ${
              order.deliveryMethod === 'delivery'
                ? 'bg-[#9B1115]/10 text-[#9B1115]'
                : 'bg-emerald-50 text-emerald-800'
            }`}
          >
            {order.deliveryMethod === 'delivery' ? (
              <>
                <Truck className="w-3.5 h-3.5" />
                Доставка 24/7
              </>
            ) : (
              <>
                <Store className="w-3.5 h-3.5" />
                Самовывоз (-5%)
              </>
            )}
          </span>

          {showBranchTag && (
            <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F5] text-[#1C1415]/85 text-xs font-bold border border-[#1C1415]/8">
              {order.branch}
            </span>
          )}

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F5] text-[#1C1415]/75 text-xs font-semibold border border-[#1C1415]/8">
            <CreditCard className="w-3 h-3 text-[#9B1115]" />
            {PAYMENT_BADGES[order.paymentMethod] || 'Kaspi QR'}
          </span>
        </div>

        {/* Bouquets & Gift Addons */}
        <div className="bg-[#FAF7F5] rounded-xl p-3 space-y-2 border border-[#1C1415]/6">
          {order.items.map((item) => (
            <div key={item.cartKey} className="space-y-1">
              <div className="flex items-start justify-between gap-2 text-sm">
                <div className="leading-snug">
                  <span className="font-extrabold text-[#1C1415]">{item.name}</span>
                  {item.volume && (
                    <span className="text-xs font-bold text-[#9B1115] ml-1.5">
                      ({item.volume})
                    </span>
                  )}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold shrink-0 ${
                    item.quantity > 1
                      ? 'bg-[#9B1115] text-[#F2C98A]'
                      : 'bg-white text-[#1C1415] border border-[#1C1415]/10'
                  }`}
                >
                  ×{item.quantity}
                </span>
              </div>
              {item.addons && item.addons.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {item.addons.map((a) => (
                    <span
                      key={a.id}
                      className="px-2 py-0.5 rounded-md bg-[#9B1115]/12 text-[#7A0C10] text-[11px] font-extrabold"
                    >
                      + {a.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Delivery / Surprise Details */}
        {parsed.deliveryDetails && (
          <div className="bg-amber-50/80 border border-amber-300/60 rounded-xl px-3 py-2.5 text-xs text-[#1C1415] font-medium leading-relaxed">
            {parsed.deliveryDetails}
          </div>
        )}

        {/* Greeting Card Message Highlight */}
        {parsed.cardMessage && (
          <div className="bg-[#FCE8E9]/65 border border-[#9B1115]/25 rounded-xl px-3.5 py-2.5 text-xs text-[#1C1415] space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-[#9B1115] flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" />
                Текст для открытки:
              </span>
              <button
                type="button"
                onClick={() => onPrint(order)}
                className="text-[11px] font-bold text-[#9B1115] underline cursor-pointer"
              >
                Распечатать
              </button>
            </div>
            <p className="italic font-medium text-[#1C1415]/90">
              «{parsed.cardMessage}»
            </p>
          </div>
        )}

        {/* Customer Contact + 1-Click WhatsApp Photo Report */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div>
            <p className="text-xs font-extrabold text-[#1C1415] flex items-center gap-1.5">
              {order.customerName}
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                <CheckCircle2 className="w-2.5 h-2.5" />
                РК
              </span>
            </p>
            <a
              href={`tel:${order.customerPhone}`}
              className="text-xs text-[#9B1115] font-bold hover:underline"
            >
              {order.customerPhone}
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href={`tel:${order.customerPhone}`}
              title="Позвонить заказчику"
              className="p-2 rounded-xl bg-[#FAF7F5] hover:bg-[#9B1115]/10 text-[#1C1415] border border-[#1C1415]/8"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
            <a
              href={buildWhatsAppPhotoLink(order)}
              target="_blank"
              rel="noreferrer"
              title="Отправить фото готового букета в WhatsApp"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold"
            >
              <Camera className="w-3.5 h-3.5" />
              Фото в WA
            </a>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-[#1C1415]/8 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#1C1415]/60">
            {order.discount > 0 ? (
              <span className="inline-flex items-center gap-1 text-[#9B1115] font-bold">
                <Sparkles className="w-3 h-3" />
                Самовывоз -5%: -{formatPrice(order.discount)}
              </span>
            ) : (
              'Сумма заказа'
            )}
          </span>
          <span className="text-lg font-extrabold text-[#1C1415]">
            {formatPrice(order.total)}
          </span>
        </div>

        {order.status === 'new' && (
          <>
            {confirmCancel ? (
              <div className="flex items-center gap-2 bg-red-50 p-2 rounded-xl border border-red-200">
                <span className="text-xs font-bold text-red-700 flex-1 pl-1">
                  Отменить заказ?
                </span>
                <button
                  onClick={() => onStatusChange(order.id, 'cancelled')}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-extrabold cursor-pointer"
                >
                  Да
                </button>
                <button
                  onClick={() => setConfirmCancel(false)}
                  className="px-3 py-1.5 rounded-lg bg-white text-[#1C1415] text-xs font-bold border border-[#1C1415]/10 cursor-pointer"
                >
                  Нет
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onStatusChange(order.id, 'preparing')}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#9B1115] hover:bg-[#7A0C10] text-white text-xs sm:text-sm font-extrabold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Flower2 className="w-4 h-4 text-[#F2C98A]" />
                  Начать сборку букета
                </button>
                <button
                  onClick={() => setConfirmCancel(true)}
                  title="Отменить заказ"
                  className="p-3 rounded-xl bg-[#FAF7F5] hover:bg-red-50 text-[#1C1415]/50 hover:text-red-600 border border-[#1C1415]/10 cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {order.status === 'preparing' && (
          <button
            onClick={() => onStatusChange(order.id, 'ready')}
            className="w-full py-3 px-4 rounded-xl bg-[#F2C98A] hover:bg-[#e8bc74] text-[#1C1415] text-xs sm:text-sm font-extrabold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <BellRing className="w-4 h-4 text-[#9B1115]" />
            Собран / Передан курьеру
          </button>
        )}

        {order.status === 'ready' && (
          <button
            onClick={() => onStatusChange(order.id, 'completed')}
            className="w-full py-3 px-4 rounded-xl bg-[#1C1415] hover:bg-[#9B1115] text-white text-xs sm:text-sm font-extrabold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-[#F2C98A]" />
            Букет вручён получателю ✓
          </button>
        )}

        {(order.status === 'completed' || order.status === 'cancelled') && (
          <div
            className={`text-center py-2 rounded-xl text-xs font-extrabold ${
              order.status === 'completed'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-600'
            }`}
          >
            {order.status === 'completed' ? 'Вручён получателю ✓' : 'Отменён'}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export function App() {
  const [session, setSession] = useState<StaffSession | null>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      return saved ? (JSON.parse(saved) as StaffSession) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [backendMode, setBackendMode] = useState<SyncBackendMode>('supabase');
  const [managerBranchFilter, setManagerBranchFilter] = useState<string>('ALL');
  const [viewTab, setViewTab] = useState<'board' | 'analytics' | 'pins' | 'history'>('board');
  const [dateScope, setDateScope] = useState<'today' | 'all'>('today');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileCol, setMobileCol] = useState<'new' | 'preparing' | 'ready'>('new');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const s = localStorage.getItem(SOUND_KEY);
      return s ? s === 'true' : true;
    } catch {
      return true;
    }
  });
  const [integrationsOpen, setIntegrationsOpen] = useState(false);
  const [printingOrder, setPrintingOrder] = useState<Order | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const knownIdsRef = useRef<Set<string>>(new Set());
  const initialLoadedRef = useRef(false);
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const effectiveBranch =
    session?.role === 'manager' ? managerBranchFilter : session?.branch || 'ALL';

  const loadOrders = useCallback(async () => {
    const res = await fetchFloristOrders();
    setBackendMode(res.mode);
    setOrders(res.orders);

    if (!initialLoadedRef.current) {
      res.orders.forEach((o) => knownIdsRef.current.add(o.id));
      initialLoadedRef.current = true;
    } else {
      let hasBrandNewForSalon = false;
      for (const o of res.orders) {
        if (!knownIdsRef.current.has(o.id)) {
          knownIdsRef.current.add(o.id);
          const matchesSalon =
            effectiveBranch === 'ALL' || o.branch === effectiveBranch;
          if (o.status === 'new' && matchesSalon) {
            hasBrandNewForSalon = true;
            sendOrderTelegramAlert(o);
          }
        }
      }
      if (hasBrandNewForSalon && soundRef.current) {
        playFloristChime();
      }
    }
  }, [effectiveBranch]);

  useEffect(() => {
    if (!session) return;
    loadOrders();

    const pollTimer = window.setInterval(loadOrders, 3000);
    const clockTimer = window.setInterval(() => setNowMs(Date.now()), 10000);

    return () => {
      window.clearInterval(pollTimer);
      window.clearInterval(clockTimer);
    };
  }, [session, effectiveBranch, loadOrders]);

  const handleLogin = (nextSession: StaffSession) => {
    initialLoadedRef.current = false;
    knownIdsRef.current.clear();
    setSession(nextSession);
    setManagerBranchFilter(nextSession.branch);
    setViewTab('board');
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } catch {
      // Ignore
    }
  };

  const handleLogout = () => {
    setSession(null);
    setViewTab('board');
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    const updated = await updateFloristOrderStatus(orderId, status, orders);
    setOrders(updated);
  };

  const handleClearArchive = async () => {
    const remaining = await clearArchivedOrders(orders, effectiveBranch);
    setOrders(remaining);
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    try {
      localStorage.setItem(SOUND_KEY, String(next));
    } catch {
      // Ignore
    }
    if (next) playFloristChime();
  };

  const scopedOrders = useMemo(() => {
    const nowDate = new Date(nowMs);
    return orders.filter((o) => {
      if (effectiveBranch !== 'ALL' && o.branch !== effectiveBranch) {
        return false;
      }
      const isActive =
        o.status === 'new' || o.status === 'preparing' || o.status === 'ready';
      if (dateScope === 'today' && !isActive && !isSameLocalDay(o.createdAt, nowDate)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hit =
          o.orderNumber.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerPhone.toLowerCase().includes(q) ||
          o.comment.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [orders, effectiveBranch, dateScope, searchQuery, nowMs]);

  const newOrders = scopedOrders.filter((o) => o.status === 'new');
  const preparingOrders = scopedOrders.filter((o) => o.status === 'preparing');
  const readyOrders = scopedOrders.filter((o) => o.status === 'ready');
  const historyOrders = scopedOrders.filter(
    (o) => o.status === 'completed' || o.status === 'cancelled'
  );

  const validOrders = scopedOrders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = validOrders.reduce((s, o) => s + o.total, 0);
  const avgCheck =
    validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;

  const topProducts = useMemo(() => {
    const counts = new Map<string, { name: string; qty: number; sum: number }>();
    for (const o of validOrders) {
      for (const item of o.items) {
        const prev = counts.get(item.name) ?? { name: item.name, qty: 0, sum: 0 };
        prev.qty += item.quantity;
        prev.sum += item.price * item.quantity;
        counts.set(item.name, prev);
      }
    }
    return Array.from(counts.values())
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 6);
  }, [validOrders]);

  const branchLeaderboard = useMemo(() => {
    const nowDate = new Date(nowMs);
    return SEMEY_BRANCHES.map((b) => {
      const bOrders = orders.filter(
        (o) =>
          o.branch === b.address &&
          o.status !== 'cancelled' &&
          (dateScope === 'all' || isSameLocalDay(o.createdAt, nowDate))
      );
      const sum = bOrders.reduce((acc, o) => acc + o.total, 0);
      return {
        ...b,
        count: bOrders.length,
        revenue: sum,
      };
    }).sort((a, b) => b.revenue - a.revenue);
  }, [orders, dateScope, nowMs]);

  if (!session) {
    return <StaffLogin onLogin={handleLogin} />;
  }

  const isManager = session.role === 'manager';
  const liveClockStr = new Date(nowMs).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-[#F6F2F0] text-[#1C1415] flex flex-col">
      {/* Top Dark Crimson POS Header */}
      <header className="sticky top-0 z-40 bg-[#1C1415] text-white border-b border-white/10 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Brand & Sync */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#9B1115] overflow-hidden border border-[#F2C98A]/40 shrink-0">
              <img
                src="/images/shynar-logo.png"
                alt="SHYNAR POS"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-editorial text-base sm:text-lg font-bold tracking-wider uppercase">
                  SHYNAR FLORIST POS
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    backendMode === 'supabase'
                      ? 'bg-[#9B1115] text-[#F2C98A]'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                  {backendMode === 'supabase' ? 'Облако 24/7' : 'Офлайн'}
                </span>
                <span className="hidden md:inline-block text-xs font-mono text-white/50 ml-1">
                  {liveClockStr}
                </span>
              </div>
              <p className="text-[11px] text-[#F2C98A] font-semibold">
                {session.registerTitle}
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {isManager ? (
              <select
                aria-label="Фильтр салона"
                value={managerBranchFilter}
                onChange={(e) => setManagerBranchFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white focus:outline-none focus:border-[#F2C98A] cursor-pointer"
              >
                <option value="ALL" className="text-[#1C1415]">
                  Все салоны Семея (3)
                </option>
                {SEMEY_BRANCHES.map((b) => (
                  <option key={b.id} value={b.address} className="text-[#1C1415]">
                    {b.registerCode} — {b.label}
                  </option>
                ))}
              </select>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/8 border border-white/10 text-xs font-bold text-white/85">
                <MapPin className="w-3.5 h-3.5 text-[#F2C98A]" />
                {session.branch}
              </span>
            )}

            <button
              onClick={loadOrders}
              title="Обновить заказы"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={toggleSound}
              title={
                soundEnabled
                  ? 'Звук новых заказов включён'
                  : 'Звук отключён'
              }
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                soundEnabled
                  ? 'bg-[#9B1115] border-[#F2C98A]/40 text-[#F2C98A]'
                  : 'bg-white/10 border-white/15 text-white/45'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {isManager && (
              <button
                onClick={() => setIntegrationsOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#F2C98A]" />
                <span className="hidden md:inline">Интеграции</span>
              </button>
            )}

            <button
              onClick={handleLogout}
              title="Закрыть смену / Сменить салон"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-red-500/25 border border-white/15 text-xs font-bold text-white/85 hover:text-red-200 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 space-y-6 print:hidden">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl p-4 border border-[#1C1415]/8 shadow-sm">
            <span className="text-xs font-bold text-[#1C1415]/55">Новые заказы</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-3xl font-extrabold text-[#1C1415]">
                {newOrders.length}
              </span>
              {newOrders.length > 0 && (
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#9B1115] text-[#F2C98A]">
                  Ждут сборки!
                </span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#1C1415]/8 shadow-sm">
            <span className="text-xs font-bold text-[#1C1415]/55">В сборке у флориста</span>
            <p className="text-3xl font-extrabold text-[#9B1115] mt-1">
              {preparingOrders.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#1C1415]/8 shadow-sm">
            <span className="text-xs font-bold text-[#1C1415]/55">У курьера / К выдаче</span>
            <p className="text-3xl font-extrabold text-emerald-600 mt-1">
              {readyOrders.length}
            </p>
          </div>

          <div className="bg-[#9B1115] text-white rounded-2xl p-4 shadow-sm">
            <span className="text-xs font-bold text-[#F2C98A]">
              {dateScope === 'today' ? 'Выручка за сегодня' : 'Выручка за период'}
            </span>
            <p className="text-2xl sm:text-3xl font-extrabold mt-1">
              {formatPrice(totalRevenue)}
            </p>
          </div>
        </div>

        {/* Navigation Tabs + Search + Date Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex flex-wrap bg-white p-1 rounded-xl border border-[#1C1415]/8">
              <button
                onClick={() => setViewTab('board')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                  viewTab === 'board'
                    ? 'bg-[#1C1415] text-white'
                    : 'text-[#1C1415]/65 hover:text-[#1C1415]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                Букеты ({newOrders.length + preparingOrders.length + readyOrders.length})
              </button>

              <button
                onClick={() => setViewTab('analytics')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                  viewTab === 'analytics'
                    ? 'bg-[#1C1415] text-white'
                    : 'text-[#1C1415]/65 hover:text-[#1C1415]'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Аналитика выручки
              </button>

              <button
                onClick={() => setViewTab('history')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                  viewTab === 'history'
                    ? 'bg-[#1C1415] text-white'
                    : 'text-[#1C1415]/65 hover:text-[#1C1415]'
                }`}
              >
                <History className="w-4 h-4" />
                Вручённые ({historyOrders.length})
              </button>

              {isManager && (
                <button
                  onClick={() => setViewTab('pins')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    viewTab === 'pins'
                      ? 'bg-[#1C1415] text-white'
                      : 'text-[#1C1415]/65 hover:text-[#1C1415]'
                  }`}
                >
                  <KeyRound className="w-4 h-4" />
                  Салоны и PIN
                </button>
              )}
            </div>

            <div className="inline-flex bg-white p-1 rounded-xl border border-[#1C1415]/8">
              <button
                onClick={() => setDateScope('today')}
                className={`px-3 py-2 rounded-lg text-xs font-extrabold cursor-pointer ${
                  dateScope === 'today'
                    ? 'bg-[#9B1115] text-white'
                    : 'text-[#1C1415]/60 hover:text-[#1C1415]'
                }`}
              >
                Сегодня
              </button>
              <button
                onClick={() => setDateScope('all')}
                className={`px-3 py-2 rounded-lg text-xs font-extrabold cursor-pointer ${
                  dateScope === 'all'
                    ? 'bg-[#9B1115] text-white'
                    : 'text-[#1C1415]/60 hover:text-[#1C1415]'
                }`}
              >
                Все дни
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {viewTab !== 'pins' && (
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#1C1415]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск № заказа, имя, адрес..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#1C1415]/10 text-xs sm:text-sm focus:outline-none focus:border-[#9B1115]"
                />
              </div>
            )}

            {isManager && viewTab === 'history' && historyOrders.length > 0 && (
              <button
                onClick={handleClearArchive}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#1C1415]/10 text-xs font-bold text-[#1C1415]/70 hover:text-red-600 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Очистить архив
              </button>
            )}
          </div>
        </div>

        {/* VIEW 1: LIVE FLORIST KANBAN BOARD */}
        {viewTab === 'board' && (
          <>
            <div className="grid grid-cols-3 gap-2 lg:hidden">
              <button
                onClick={() => setMobileCol('new')}
                className={`py-2.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                  mobileCol === 'new'
                    ? 'bg-[#9B1115] text-white border-[#9B1115]'
                    : 'bg-white text-[#1C1415]/70 border-[#1C1415]/10'
                }`}
              >
                Новые ({newOrders.length})
              </button>
              <button
                onClick={() => setMobileCol('preparing')}
                className={`py-2.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                  mobileCol === 'preparing'
                    ? 'bg-[#F2C98A] text-[#1C1415] border-[#F2C98A]'
                    : 'bg-white text-[#1C1415]/70 border-[#1C1415]/10'
                }`}
              >
                В сборке ({preparingOrders.length})
              </button>
              <button
                onClick={() => setMobileCol('ready')}
                className={`py-2.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                  mobileCol === 'ready'
                    ? 'bg-[#1C1415] text-white border-[#1C1415]'
                    : 'bg-white text-[#1C1415]/70 border-[#1C1415]/10'
                }`}
              >
                У курьера ({readyOrders.length})
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
              {/* Column 1: New */}
              <section
                className={`space-y-3 ${mobileCol !== 'new' ? 'hidden lg:block' : ''}`}
              >
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9B1115]" />
                    <h2 className="text-sm font-extrabold uppercase tracking-wider">
                      Новые заказы
                    </h2>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white border border-[#1C1415]/10">
                    {newOrders.length}
                  </span>
                </div>

                <div className="space-y-3">
                  <AnimatePresence>
                    {newOrders.map((o) => (
                      <OrderCard
                        key={o.id}
                        order={o}
                        nowMs={nowMs}
                        showBranchTag={effectiveBranch === 'ALL'}
                        onStatusChange={handleStatusChange}
                        onPrint={setPrintingOrder}
                      />
                    ))}
                  </AnimatePresence>
                  {newOrders.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#1C1415]/15 bg-white/45 p-8 text-center text-xs text-[#1C1415]/55 space-y-1">
                      <p className="font-bold">
                        {effectiveBranch === 'ALL'
                          ? 'Новых заказов по всем 3 салонам пока нет'
                          : `Новых заказов в салон «${effectiveBranch}» пока нет`}
                      </p>
                      {effectiveBranch !== 'ALL' && (
                        <p className="text-[11px] text-[#1C1415]/45">
                          На этот терминал поступают заказы, выбранные на филиал {effectiveBranch}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </section>

              {/* Column 2: Preparing */}
              <section
                className={`space-y-3 ${
                  mobileCol !== 'preparing' ? 'hidden lg:block' : ''
                }`}
              >
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D49B3E]" />
                    <h2 className="text-sm font-extrabold uppercase tracking-wider">
                      Собираются флористом
                    </h2>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white border border-[#1C1415]/10">
                    {preparingOrders.length}
                  </span>
                </div>

                <div className="space-y-3">
                  <AnimatePresence>
                    {preparingOrders.map((o) => (
                      <OrderCard
                        key={o.id}
                        order={o}
                        nowMs={nowMs}
                        showBranchTag={effectiveBranch === 'ALL'}
                        onStatusChange={handleStatusChange}
                        onPrint={setPrintingOrder}
                      />
                    ))}
                  </AnimatePresence>
                  {preparingOrders.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#1C1415]/15 bg-white/45 p-8 text-center text-xs text-[#1C1415]/50">
                      Сейчас нет букетов на столе сборки
                    </div>
                  )}
                </div>
              </section>

              {/* Column 3: Ready / Out for delivery */}
              <section
                className={`space-y-3 ${mobileCol !== 'ready' ? 'hidden lg:block' : ''}`}
              >
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <h2 className="text-sm font-extrabold uppercase tracking-wider">
                      У курьера / К выдаче
                    </h2>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white border border-[#1C1415]/10">
                    {readyOrders.length}
                  </span>
                </div>

                <div className="space-y-3">
                  <AnimatePresence>
                    {readyOrders.map((o) => (
                      <OrderCard
                        key={o.id}
                        order={o}
                        nowMs={nowMs}
                        showBranchTag={effectiveBranch === 'ALL'}
                        onStatusChange={handleStatusChange}
                        onPrint={setPrintingOrder}
                      />
                    ))}
                  </AnimatePresence>
                  {readyOrders.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#1C1415]/15 bg-white/45 p-8 text-center text-xs text-[#1C1415]/50">
                      Нет букетов в доставке или ожидающих самовывоза
                    </div>
                  )}
                </div>
              </section>
            </div>
          </>
        )}

        {/* VIEW 2: ANALYTICS */}
        {viewTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#1C1415]/8 space-y-5">
                <h3 className="text-lg font-extrabold">Показатели салона</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#FAF7F5] rounded-2xl p-4">
                    <span className="text-xs text-[#1C1415]/55 font-bold">
                      Заказов принято
                    </span>
                    <p className="text-2xl font-extrabold mt-1">{validOrders.length}</p>
                  </div>
                  <div className="bg-[#FAF7F5] rounded-2xl p-4">
                    <span className="text-xs text-[#1C1415]/55 font-bold">Средний чек</span>
                    <p className="text-2xl font-extrabold text-[#9B1115] mt-1">
                      {formatPrice(avgCheck)}
                    </p>
                  </div>
                  <div className="bg-[#FAF7F5] rounded-2xl p-4">
                    <span className="text-xs text-[#1C1415]/55 font-bold">Доставка 24/7</span>
                    <p className="text-xl font-extrabold mt-1">
                      {validOrders.filter((o) => o.deliveryMethod === 'delivery').length}
                    </p>
                  </div>
                  <div className="bg-[#FAF7F5] rounded-2xl p-4">
                    <span className="text-xs text-[#1C1415]/55 font-bold">Самовывоз</span>
                    <p className="text-xl font-extrabold mt-1">
                      {validOrders.filter((o) => o.deliveryMethod === 'pickup').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#1C1415]/8 space-y-4">
                <h3 className="text-lg font-extrabold">Популярные букеты</h3>
                {topProducts.length === 0 ? (
                  <p className="text-sm text-[#1C1415]/55">Пока нет заказов за выбранный период</p>
                ) : (
                  <div className="space-y-2.5">
                    {topProducts.map((prod, idx) => (
                      <div
                        key={prod.name}
                        className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F5]"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-lg bg-[#9B1115] text-[#F2C98A] text-xs font-extrabold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className="text-sm font-extrabold">{prod.name}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs sm:text-sm">
                          <span className="font-bold text-[#1C1415]/65">{prod.qty} шт.</span>
                          <span className="font-extrabold text-[#9B1115]">
                            {formatPrice(prod.sum)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {isManager && (
              <div className="bg-white rounded-3xl p-6 border border-[#1C1415]/8 space-y-4">
                <h3 className="text-lg font-extrabold">
                  Выручка по всем 3 салонам SHYNAR FLOWERS ({dateScope === 'today' ? 'сегодня' : 'все дни'})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {branchLeaderboard.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-2xl bg-[#FAF7F5] border border-[#1C1415]/6 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <span className="text-[11px] font-extrabold uppercase text-[#9B1115]">
                          {b.registerCode}
                        </span>
                        <p className="text-sm font-extrabold text-[#1C1415] mt-0.5">
                          {b.label}
                        </p>
                      </div>
                      <div className="flex items-baseline justify-between pt-2 border-t border-[#1C1415]/8">
                        <span className="text-xs text-[#1C1415]/60 font-semibold">
                          {b.count} зак.
                        </span>
                        <span className="text-base font-extrabold text-[#1C1415]">
                          {formatPrice(b.revenue)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: ARCHIVE */}
        {viewTab === 'history' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {historyOrders.length === 0 ? (
              <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-[#1C1415]/8 text-sm text-[#1C1415]/55">
                Вручённых и отменённых букетов за выбранный период нет
              </div>
            ) : (
              historyOrders.map((o) => (
                <OrderCard
                  key={o.id}
                  order={o}
                  nowMs={nowMs}
                  showBranchTag={effectiveBranch === 'ALL'}
                  onStatusChange={handleStatusChange}
                  onPrint={setPrintingOrder}
                />
              ))
            )}
          </div>
        )}

        {/* VIEW 4: MANAGER PIN ADMINISTRATION */}
        {isManager && viewTab === 'pins' && <PinManagementPanel />}
      </main>

      <IntegrationsModal
        isOpen={integrationsOpen}
        onClose={() => setIntegrationsOpen(false)}
        onUpdated={loadOrders}
      />

      <ReceiptPrintModal
        order={printingOrder}
        onClose={() => setPrintingOrder(null)}
      />
    </div>
  );
}

export default App;
