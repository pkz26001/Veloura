import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItemState {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  personalizationText?: string;
}

interface CartStore {
  items: CartItemState[];
  addItem: (item: CartItemState) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: () => number;
}

const TAX_RATE = 0.05; // 5%

export const useCartStore = create<CartStore>()(  
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.productId === item.productId);
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          ),
        })),
      
      clearCart: () => set({ items: [] }),
      
      getItemCount: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getSubtotal: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      
      getTax: () => {
        const state = get();
        const subtotal = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        return subtotal * TAX_RATE;
      },
      
      getTotal: () => {
        const state = get();
        const subtotal = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        const tax = subtotal * TAX_RATE;
        return subtotal + tax;
      },
    }),
    {
      name: 'veloura-cart',
    }
  )
);
