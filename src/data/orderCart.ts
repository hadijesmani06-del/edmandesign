import { useCallback, useEffect, useState } from 'react';
import {
  DEADLINE_OPTIONS,
  ORDER_VISUAL_STYLES,
  type OrderServiceType,
} from './studioData';

export interface CartItem {
  id: string;
  title: string;
  serviceType: OrderServiceType;
  visualStyle: string;
  deadline: string;
  unitPriceMillion: number;
  quantity: number;
  brandName: string;
  notes: string;
  referenceProject?: string;
  addedAt: string;
}

export const CART_STORAGE_KEY = 'edman_graphic_cart_v1';
const CART_EVENT = 'edman-cart-updated';

export const SERVICE_BASE_PRICE_MILLION: Record<OrderServiceType, number> = {
  'طراحی لوگو': 6.5,
  'پکیج اینستاگرام': 8.5,
  'پوستر تبلیغاتی': 4.5,
  'ست اداری': 7.5,
  'طراحی بسته‌بندی': 11,
  'تدوین و موشن گرافیک': 7,
  'سایر موارد': 5,
};

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export function formatPriceMillion(amountMillion: number): string {
  const rounded = Math.round(amountMillion * 10) / 10;
  return `${toPersianDigits(rounded)} میلیون تومان`;
}

export function getDeadlineFactor(deadline: string): number {
  if (deadline.includes('فوری')) return 1.2;
  return 1;
}

export function getCartItemTotalMillion(item: CartItem): number {
  const factor = getDeadlineFactor(item.deadline);
  return Math.round(item.unitPriceMillion * item.quantity * factor * 10) / 10;
}

export function readCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function writeCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
  window.dispatchEvent(new CustomEvent(CART_EVENT));
}

export function createCartItem(input: {
  title: string;
  serviceType: OrderServiceType;
  visualStyle?: string;
  deadline?: string;
  unitPriceMillion?: number;
  quantity?: number;
  brandName?: string;
  notes?: string;
  referenceProject?: string;
}): CartItem {
  const uniqueId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  return {
    id: uniqueId,
    title: input.title,
    serviceType: input.serviceType,
    visualStyle: input.visualStyle || ORDER_VISUAL_STYLES[0],
    deadline: input.deadline || DEADLINE_OPTIONS[1].value,
    unitPriceMillion:
      input.unitPriceMillion ?? SERVICE_BASE_PRICE_MILLION[input.serviceType] ?? 5,
    quantity: Math.max(1, input.quantity ?? 1),
    brandName: input.brandName || '',
    notes: input.notes || '',
    referenceProject: input.referenceProject,
    addedAt: new Date().toLocaleDateString('fa-IR', {
      month: 'short',
      day: 'numeric',
    }),
  };
}

export function addToCartStorage(
  input: Parameters<typeof createCartItem>[0]
): CartItem[] {
  const current = readCartFromStorage();
  const existingIdx = current.findIndex(
    (item) =>
      item.title === input.title &&
      item.serviceType === input.serviceType &&
      !input.notes &&
      !item.notes
  );

  let next: CartItem[];
  if (existingIdx !== -1) {
    next = current.map((item, idx) =>
      idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
    );
  } else {
    next = [createCartItem(input), ...current];
  }
  writeCartToStorage(next);
  return next;
}

export function useOrderCart() {
  const [items, setItems] = useState<CartItem[]>(() => readCartFromStorage());

  useEffect(() => {
    const sync = () => {
      setItems(readCartFromStorage());
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY || e.key === null) {
        sync();
      }
    };

    window.addEventListener(CART_EVENT, sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CART_EVENT, sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const addItem = useCallback((input: Parameters<typeof createCartItem>[0]) => {
    const next = addToCartStorage(input);
    setItems(next);
    return next;
  }, []);

  const updateItem = useCallback((id: string, patch: Partial<CartItem>) => {
    setItems((prev) => {
      const next = prev.map((item) => {
        if (item.id !== id) return item;
        const updatedService = patch.serviceType ?? item.serviceType;
        const serviceChanged = patch.serviceType && patch.serviceType !== item.serviceType;
        return {
          ...item,
          ...patch,
          unitPriceMillion:
            patch.unitPriceMillion ??
            (serviceChanged
              ? SERVICE_BASE_PRICE_MILLION[updatedService]
              : item.unitPriceMillion),
          quantity: Math.max(1, patch.quantity ?? item.quantity),
        };
      });
      writeCartToStorage(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      writeCartToStorage(next);
      return next;
    });
  }, []);

  const duplicateItem = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (!target) return prev;
      const copy = createCartItem({
        title: `${target.title} (نسخه جدید)`,
        serviceType: target.serviceType,
        visualStyle: target.visualStyle,
        deadline: target.deadline,
        unitPriceMillion: target.unitPriceMillion,
        quantity: 1,
        brandName: target.brandName,
        notes: target.notes,
        referenceProject: target.referenceProject,
      });
      const next = [copy, ...prev];
      writeCartToStorage(next);
      return next;
    });
  }, []);

  const replaceCart = useCallback((nextItems: CartItem[]) => {
    writeCartToStorage(nextItems);
    setItems(nextItems);
  }, []);

  const clearCart = useCallback(() => {
    writeCartToStorage([]);
    setItems([]);
  }, []);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalMillion =
    Math.round(items.reduce((acc, item) => acc + getCartItemTotalMillion(item), 0) * 10) / 10;

  return {
    items,
    totalCount,
    totalMillion,
    addItem,
    updateItem,
    removeItem,
    duplicateItem,
    replaceCart,
    clearCart,
  };
}
