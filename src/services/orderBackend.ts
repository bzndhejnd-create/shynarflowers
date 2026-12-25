import { CartItem, DeliveryMethod, Order, OrderStatus, PaymentMethod } from '../types/catalog';

const SUPABASE_STORAGE_KEY = 'shynar_supabase_config_v1';
export const PRIMARY_SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://gbsrcaypfidaykzufmma.supabase.co';
export const PRIMARY_SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_hUEsO7Lh76Z79MqBAYKJkQ_y-wxm5Z0';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

const sanitizeEnvValue = (val?: string): string =>
  (val || '').trim().replace(/^["']+|["']+$/g, '');

export const getSupabaseConfig = (): SupabaseConfig => {
  try {
    const raw = localStorage.getItem(SUPABASE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SupabaseConfig;
      if (parsed.url && parsed.anonKey) {
        return {
          url: sanitizeEnvValue(parsed.url).replace(/\/$/, ''),
          anonKey: sanitizeEnvValue(parsed.anonKey),
        };
      }
    }
  } catch {
    // Ignore
  }

  return {
    url: sanitizeEnvValue(PRIMARY_SUPABASE_URL).replace(/\/$/, ''),
    anonKey: sanitizeEnvValue(PRIMARY_SUPABASE_ANON_KEY),
  };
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
  items: CartItem[];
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

const orderToRow = (o: Order): SupabaseOrderRow => ({
  id: o.id,
  order_number: o.orderNumber,
  created_at: o.createdAt,
  status: o.status,
  items: o.items,
  subtotal: o.subtotal,
  discount: o.discount,
  total: o.total,
  customer_name: o.customerName,
  customer_phone: o.customerPhone,
  delivery_method: o.deliveryMethod,
  payment_method: o.paymentMethod,
  branch: o.branch,
  comment: o.comment,
  telegram_sent: Boolean(o.telegramSent),
});

export type SyncBackendMode = 'supabase' | 'offline';

export const fetchSingleRemoteOrder = async (
  orderId: string
): Promise<Order | null> => {
  const sb = getSupabaseConfig();
  try {
    const res = await fetch(
      `${sb.url}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}&select=*&limit=1`,
      {
        headers: buildSupabaseHeaders(sb.anonKey),
      }
    );
    if (res.ok) {
      const rows = (await res.json()) as SupabaseOrderRow[];
      return rows[0] ? rowToOrder(rows[0]) : null;
    }
  } catch {
    // Ignore
  }
  return null;
};

export const createRemoteOrder = async (
  draft: Omit<Order, 'orderNumber'> & { orderNumber?: string },
  existingOrders: Order[]
): Promise<{ mode: SyncBackendMode; order: Order }> => {
  const sb = getSupabaseConfig();

  // Only inspect Shynar Flowers orders (id=like.shn-*) so order numbers stay cleanly isolated
  let latestOrders = existingOrders;
  try {
    const latestRes = await fetch(
      `${sb.url}/rest/v1/orders?select=order_number&id=like.shn-*&order=created_at.desc&limit=30`,
      { headers: buildSupabaseHeaders(sb.anonKey) }
    );
    if (latestRes.ok) {
      const rows = (await latestRes.json()) as Array<{ order_number: string }>;
      if (rows.length > 0) {
        latestOrders = rows.map((r) => ({ orderNumber: r.order_number } as Order));
      }
    }
  } catch {
    // Fallback
  }

  let max = 1000;
  for (const o of latestOrders) {
    const m = (o.orderNumber || '').match(/(\d+)/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n > max) max = n;
    }
  }

  const orderToSave: Order = {
    ...draft,
    orderNumber: draft.orderNumber || `#SF-${max + 1}`,
  };

  let lastError = '';
  try {
    const res = await fetch(`${sb.url}/rest/v1/orders`, {
      method: 'POST',
      headers: buildSupabaseHeaders(sb.anonKey, {
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      }),
      body: JSON.stringify(orderToRow(orderToSave)),
    });

    if (res.ok) {
      const rows = (await res.json()) as SupabaseOrderRow[];
      if (rows[0]) {
        return { mode: 'supabase', order: rowToOrder(rows[0]) };
      }
      return { mode: 'supabase', order: orderToSave };
    } else {
      lastError = await res.text();
    }
  } catch (err) {
    lastError = err instanceof Error ? err.message : 'Network error';
  }

  throw new Error(
    `Не удалось отправить заказ в салон цветов. Проверьте интернет и повторите попытку (${lastError.slice(
      0,
      80
    )})`
  );
};

export const patchRemoteOrder = async (
  orderId: string,
  patch: Partial<Pick<Order, 'status' | 'telegramSent'>>
): Promise<boolean> => {
  const sb = getSupabaseConfig();
  try {
    const body: Record<string, unknown> = {};
    if (patch.status) body.status = patch.status;
    if (typeof patch.telegramSent === 'boolean') body.telegram_sent = patch.telegramSent;

    const res = await fetch(
      `${sb.url}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}`,
      {
        method: 'PATCH',
        headers: buildSupabaseHeaders(sb.anonKey, {
          'Content-Type': 'application/json',
        }),
        body: JSON.stringify(body),
      }
    );
    if (res.ok) return true;
  } catch {
    // Ignore
  }
  return false;
};
