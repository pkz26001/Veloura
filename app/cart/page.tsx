'use client';

import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/utils/helpers';
import Link from 'next/link';
import { ROUTES } from '@/utils/constants';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function CartPage() {
  const cartStore = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Redirect to checkout after a brief delay for animation
    setTimeout(() => {
      window.location.href = ROUTES.CHECKOUT;
    }, 300);
  };

  if (cartStore.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 mx-auto text-gray-300 mb-4" />
            <h1 className="text-3xl font-bold text-luxury-navy mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">
              Start shopping to add items to your cart
            </p>
            <Link
              href={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 px-8 py-3 bg-luxury-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition"
            >
              Continue Shopping
              <ArrowLeft className="h-5 w-5 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = cartStore.getSubtotal();
  const tax = cartStore.getTax();
  const total = cartStore.getTotal();

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-luxury-navy mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartStore.items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200"
              >
                {/* Product Image */}
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0" />

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-luxury-navy">{item.product?.name}</h3>
                  <p className="text-sm text-gray-600">{item.product?.description}</p>
                  <div className="mt-2 flex items-center gap-4">
                    <span className="font-bold text-luxury-gold">
                      {formatPrice((item.product?.price || 0) * item.quantity)}
                    </span>
                    <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
                      <button
                        onClick={() => cartStore.updateQuantity(item.productId, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="px-3 py-1">{item.quantity}</span>
                      <button
                        onClick={() => cartStore.updateQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => cartStore.removeItem(item.productId)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-luxury-ivory p-6 rounded-lg border border-gray-200 sticky top-20">
              <h2 className="text-2xl font-bold text-luxury-navy mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 border-b border-gray-200 pb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (5%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="text-xl font-bold text-luxury-navy">Total</span>
                <span className="text-2xl font-bold text-luxury-gold">{formatPrice(total)}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-3 bg-luxury-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition disabled:opacity-50"
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </motion.button>

              <Link
                href={ROUTES.PRODUCTS}
                className="block text-center text-luxury-navy hover:text-luxury-gold transition mt-4 font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
