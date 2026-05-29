'use client';

import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { ROUTES } from '@/utils/constants';
import { ProductCard } from '@/components/products/ProductCard';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';

export default function WishlistPage() {
  const wishlistStore = useWishlistStore();
  const cartStore = useCartStore();

  if (wishlistStore.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <Heart className="h-24 w-24 mx-auto text-gray-300 mb-4" />
            <h1 className="text-3xl font-bold text-luxury-navy mb-4">Your Wishlist is Empty</h1>
            <p className="text-gray-600 mb-8">
              Save your favorite items for later
            </p>
            <Link
              href={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 px-8 py-3 bg-luxury-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-luxury-navy mb-2">Your Wishlist</h1>
        <p className="text-gray-600 mb-8">
          You have {wishlistStore.items.length} item{wishlistStore.items.length !== 1 ? 's' : ''}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistStore.items.map((item) => (
            item.product && <ProductCard key={item.productId} product={item.product} />
          ))}
        </div>
      </div>
    </div>
  );
}
