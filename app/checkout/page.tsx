'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/utils/helpers';
import { ROUTES } from '@/utils/constants';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';

export default function CheckoutPage() {
  const cartStore = useCartStore();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review' | 'success'>('shipping');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postcode: '',
    paymentMethod: 'card',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('review');
  };

  const handleCompleteOrder = async () => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartStore.items,
          subtotal: cartStore.getSubtotal(),
          tax: cartStore.getTax(),
          shippingCost: 0,
          discountAmount: 0,
          total: cartStore.getTotal(),
          shippingAddress: formData,
          billingAddress: formData,
          paymentMethod: formData.paymentMethod,
        }),
      });

      if (response.ok) {
        cartStore.clearCart();
        setStep('success');
      }
    } catch (error) {
      console.error('Error completing order:', error);
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="mb-6 flex justify-center">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
              <Check className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-luxury-navy mb-4">Order Confirmed!</h1>
          <p className="text-gray-600 mb-8">
            Your order has been placed successfully. We'll send you updates via email.
          </p>
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 px-8 py-3 bg-luxury-gold text-white rounded-lg font-semibold"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cartStore.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-luxury-navy mb-4">Your Cart is Empty</h1>
            <Link
              href={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 px-8 py-3 bg-luxury-gold text-white rounded-lg font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <Link href={ROUTES.CART} className="flex items-center gap-2 text-luxury-navy hover:text-luxury-gold mb-8">
          <ArrowLeft className="h-5 w-5" />
          Back to Cart
        </Link>

        <h1 className="text-4xl font-bold text-luxury-navy mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePayment} className="space-y-6">
              {/* Shipping Address */}
              <div className="bg-luxury-ivory p-6 rounded-lg">
                <h2 className="text-xl font-bold text-luxury-navy mb-4">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field col-span-2"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field col-span-2"
                    required
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="input-field col-span-2"
                    required
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="postcode"
                    placeholder="Postal Code"
                    value={formData.postcode}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-luxury-ivory p-6 rounded-lg">
                <h2 className="text-xl font-bold text-luxury-navy mb-4">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: 'card', label: 'Credit/Debit Card' },
                    { value: 'paypal', label: 'PayPal' },
                    { value: 'cod', label: 'Cash on Delivery' },
                  ].map((method) => (
                    <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={formData.paymentMethod === method.value}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span>{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-luxury-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition"
              >
                Continue to Review
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-luxury-ivory p-6 rounded-lg sticky top-20">
              <h2 className="text-xl font-bold text-luxury-navy mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 max-h-96 overflow-y-auto border-b border-gray-200 pb-6">
                {cartStore.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.product?.name} x{item.quantity}
                    </span>
                    <span className="font-semibold">
                      {formatPrice((item.product?.price || 0) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartStore.getSubtotal())}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>{formatPrice(cartStore.getTax())}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-bold text-luxury-gold">
                    {formatPrice(cartStore.getTotal())}
                  </span>
                </div>
              </div>

              {step === 'review' && (
                <button
                  onClick={handleCompleteOrder}
                  className="w-full mt-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  Place Order
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
