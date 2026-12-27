export type DeliveryMethod = 'delivery' | 'pickup';
export type PaymentMethod = 'kaspi' | 'kaspi_red' | 'card' | 'cash';
export type OrderStatus = 'new' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface OrderAddon {
  id: string;
  name: string;
  price: number;
}

export interface OrderItem {
  cartKey: string;
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  volume?: string;
  addons?: OrderAddon[];
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  customerPhone: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  branch: string;
  comment: string;
  telegramSent?: boolean;
}

export interface BranchInfo {
  id: string;
  registerCode: string;
  label: string;
  address: string;
  defaultPin: string;
}

export const MANAGER_DEFAULT_PIN = '9000';
export const SHYNAR_PHONE = '+7 (708) 915-49-08';

export const SEMEY_BRANCHES: BranchInfo[] = [
  {
    id: 'dulatova',
    registerCode: 'Салон №1',
    label: 'М. Дулатова, 139 (Центр)',
    address: 'ул. М. Дулатова, 139',
    defaultPin: '1010',
  },
  {
    id: 'momyshuly',
    registerCode: 'Салон №2',
    label: 'Б. Момышулы, 21/1 (Парк)',
    address: 'ул. Б. Момышулы, 21/1',
    defaultPin: '2020',
  },
  {
    id: 'ustkamenogorskaya',
    registerCode: 'Салон №3',
    label: 'Усть-Каменогорская, 6г/1 (Восточный)',
    address: 'ул. Усть-Каменогорская, 6г/1',
    defaultPin: '3030',
  },
];

export const formatPrice = (price: number): string =>
  `${price.toLocaleString('ru-RU')} ₸`;

export interface TelegramConfig {
  botToken: string;
  chatId: string;
  enabled: boolean;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export interface StaffSession {
  role: 'manager' | 'florist';
  branch: string; // 'ALL' for manager, exact branch address for salon florist
  registerTitle: string;
  loginAt: string;
}
