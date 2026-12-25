import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, DeliveryMethod, Order, OrderFormData } from '../types/catalog';
import { sendOrderToTelegram } from '../services/telegramService';
import {
  createRemoteOrder,
  fetchSingleRemoteOrder,
  patchRemoteOrder,
} from '../services/orderBackend';

const ACTIVE_ORDER_CACHE_KEY = 'shynar_active_order_data_v1';
const ACTIVE_ORDER_ID_KEY = 'shynar_active_customer_order_v1';

export const calculateOrderTotals = (
  items: CartItem[],
  deliveryMethod: DeliveryMethod = 'delivery'
): { subtotal: number; discount: number; total: number; pickupDiscountApplied: boolean } => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const pickupDiscountApplied = deliveryMethod === 'pickup' && subtotal > 0;
  const discount = pickupDiscountApplied ? Math.round(subtotal * 0.05) : 0;

  return {
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount),
    pickupDiscountApplied,
  };
};

export const composeFlowerOrderNotes = (form: OrderFormData): string => {
  const parts: string[] = [];

  if (form.deliveryMethod === 'delivery') {
    if (form.isSurprise) {
      parts.push(
        `🎁 СЮРПРИЗ (узнать адрес у получателя): ${
          form.recipientName.trim() || 'Получатель'
        } ${form.recipientPhone.trim()}`
      );
    } else if (form.deliveryAddress.trim()) {
      parts.push(`📍 Адрес: ${form.deliveryAddress.trim()}`);
      if (form.recipientName.trim() || form.recipientPhone.trim()) {
        parts.push(
          `👤 Получатель: ${[form.recipientName.trim(), form.recipientPhone.trim()]
            .filter(Boolean)
            .join(', ')}`
        );
      }
    }
  }

  if (form.deliveryTime.trim()) {
    parts.push(`⏰ Время: ${form.deliveryTime.trim()}`);
  }

  if (form.cardMessage.trim()) {
    parts.push(`💌 Открытка: «${form.cardMessage.trim()}»`);
  }

  return parts.join(' | ');
};

interface OrderContextType {
  activeCustomerOrder: Order | null;
  placeOrder: (items: CartItem[], form: OrderFormData) => Promise<Order>;
  dismissActiveCustomerOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeCustomerOrderId, setActiveCustomerOrderId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_ORDER_ID_KEY);
    } catch {
      return null;
    }
  });

  const [activeCustomerOrder, setActiveCustomerOrder] = useState<Order | null>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_ORDER_CACHE_KEY);
      return saved ? (JSON.parse(saved) as Order) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!activeCustomerOrderId) {
      setActiveCustomerOrder(null);
      return;
    }

    let mounted = true;

    const pollMyOrder = async () => {
      const remote = await fetchSingleRemoteOrder(activeCustomerOrderId);
      if (mounted && remote) {
        setActiveCustomerOrder(remote);
        try {
          localStorage.setItem(ACTIVE_ORDER_CACHE_KEY, JSON.stringify(remote));
        } catch {
          // Ignore
        }
      }
    };

    pollMyOrder();

    if (
      activeCustomerOrder &&
      activeCustomerOrder.id === activeCustomerOrderId &&
      (activeCustomerOrder.status === 'completed' ||
        activeCustomerOrder.status === 'cancelled')
    ) {
      return () => {
        mounted = false;
      };
    }

    const timer = window.setInterval(pollMyOrder, 3000);
    return () => {
      mounted = false;
      window.clearInterval(timer);
    };
  }, [activeCustomerOrderId, activeCustomerOrder?.status]);

  const placeOrder = async (items: CartItem[], form: OrderFormData): Promise<Order> => {
    const { subtotal, discount, total } = calculateOrderTotals(
      items,
      form.deliveryMethod
    );
    const id = `shn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const structuredNotes = composeFlowerOrderNotes(form);

    const { order: createdOrder } = await createRemoteOrder(
      {
        id,
        createdAt: new Date().toISOString(),
        status: 'new',
        items,
        subtotal,
        discount,
        total,
        customerName: form.name.trim(),
        customerPhone: form.phone.trim(),
        deliveryMethod: form.deliveryMethod,
        paymentMethod: form.paymentMethod,
        branch: form.branch,
        comment: structuredNotes,
      },
      activeCustomerOrder ? [activeCustomerOrder] : []
    );

    setActiveCustomerOrder(createdOrder);
    setActiveCustomerOrderId(createdOrder.id);

    try {
      localStorage.setItem(ACTIVE_ORDER_CACHE_KEY, JSON.stringify(createdOrder));
      localStorage.setItem(ACTIVE_ORDER_ID_KEY, createdOrder.id);
    } catch {
      // Ignore
    }

    sendOrderToTelegram(createdOrder).then((res) => {
      if (res.ok) {
        patchRemoteOrder(createdOrder.id, { telegramSent: true });
      }
    });

    return createdOrder;
  };

  const dismissActiveCustomerOrder = () => {
    setActiveCustomerOrderId(null);
    setActiveCustomerOrder(null);
    try {
      localStorage.removeItem(ACTIVE_ORDER_ID_KEY);
      localStorage.removeItem(ACTIVE_ORDER_CACHE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <OrderContext.Provider
      value={{
        activeCustomerOrder,
        placeOrder,
        dismissActiveCustomerOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
