export type CatalogCategory =
  | 'Розы и монобукеты'
  | 'Авторские букеты'
  | 'В коробках и корзинах'
  | 'Комбо и акции'
  | 'Шары и подарки';

export interface BouquetVariant {
  label: string;
  labelKz?: string;
  price: number;
  image?: string;
  gallery?: string[];
}

export interface BouquetItem {
  id: string;
  name: string;
  nameKz: string;
  description: string;
  descriptionKz: string;
  price: number;
  category: CatalogCategory;
  image: string;
  gallery?: string[];
  sizeLabel?: string;
  variants?: BouquetVariant[];
  badge?: string;
  badgeKz?: string;
  allowAddons?: boolean;
}

export interface BouquetAddon {
  id: 'topper' | 'balloons' | 'sweets' | 'bento';
  name: string;
  nameKz: string;
  shortName: string;
  shortNameKz: string;
  price: number;
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  nameKz?: string;
  price: number; // unit price including selected addons
  basePrice?: number;
  category: CatalogCategory;
  image: string;
  volume?: string; // stores selected bouquet size/stem count for DB compatibility
  addons?: BouquetAddon[];
  quantity: number;
}

export type DeliveryMethod = 'delivery' | 'pickup';
export type PaymentMethod = 'kaspi' | 'kaspi_red' | 'card' | 'cash';

export interface OrderFormData {
  name: string;
  phone: string;
  branch: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  isSurprise: boolean;
  recipientName: string;
  recipientPhone: string;
  deliveryAddress: string;
  deliveryTime: string;
  cardMessage: string;
}

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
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

export interface TelegramConfig {
  botToken: string;
  chatId: string;
  enabled: boolean;
}
