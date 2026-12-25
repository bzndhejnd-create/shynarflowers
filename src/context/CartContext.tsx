import React, { createContext, useContext, useEffect, useState } from 'react';
import { BouquetAddon, BouquetItem, BouquetVariant, CartItem } from '../types/catalog';

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: BouquetItem, variant?: BouquetVariant, addons?: BouquetAddon[]) => void;
  removeFromCart: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  getItemQuantity: (itemId: string, sizeLabel?: string, addons?: BouquetAddon[]) => number;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'shynar_flowers_cart_v1';

export const buildCartKey = (
  id: string,
  sizeLabel?: string,
  addons?: BouquetAddon[]
): string => {
  const addonPart =
    addons && addons.length > 0
      ? `__add_${addons
          .map((a) => a.id)
          .sort()
          .join('+')}`
      : '';
  return `${id}${sizeLabel ? `__${sizeLabel}` : ''}${addonPart}`;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (
    item: BouquetItem,
    variant?: BouquetVariant,
    addons?: BouquetAddon[]
  ) => {
    const resolvedSize = variant?.label ?? item.sizeLabel;
    const basePrice = variant?.price ?? item.price;
    const addonsSum = (addons ?? []).reduce((sum, a) => sum + a.price, 0);
    const resolvedPrice = basePrice + addonsSum;
    const sortedAddons = addons && addons.length > 0 ? [...addons] : undefined;
    const cartKey = buildCartKey(item.id, resolvedSize, sortedAddons);

    setItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: item.id,
          name: item.name,
          nameKz: item.nameKz,
          price: resolvedPrice,
          basePrice,
          category: item.category,
          image: item.image,
          volume: resolvedSize,
          addons: sortedAddons,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (cartKey: string) => {
    setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, quantity } : i))
    );
  };

  const getItemQuantity = (
    itemId: string,
    sizeLabel?: string,
    addons?: BouquetAddon[]
  ): number => {
    const key = buildCartKey(itemId, sizeLabel, addons);
    return items.find((i) => i.cartKey === key)?.quantity ?? 0;
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getItemQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
