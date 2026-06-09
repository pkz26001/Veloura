import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WishlistItemState {
  id: string;
  productId: string;
  name: string;
  price: number;
  image?: string;
  addedAt: Date;
}

interface WishlistStore {
  items: WishlistItemState[];
  addItem: (item: WishlistItemState) => void;
  removeItem: (productId: string) => void;
  clearWishlist: () => void;
  getItemCount: () => number;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) =>
        set((state) => {
          const exists = state.items.some((i) => i.productId === item.productId);
          if (exists) return state;
          return { items: [...state.items, item] };
        }),
      
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      
      clearWishlist: () => set({ items: [] }),
      
      getItemCount: () => {
        const state = get();
        return state.items.length;
      },
      
      isInWishlist: (productId) => {
        const state = get();
        return state.items.some((i) => i.productId === productId);
      },
    }),
    {
      name: 'veloura-wishlist',
    }
  )
);
