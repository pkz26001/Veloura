'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { ROUTES } from '@/utils/constants';
import { Menu, X, Heart, ShoppingCart, User, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { data: session } = useSession();
  const cartCount = useCartStore((state) => state.getItemCount());
  const wishlistCount = useWishlistStore((state) => state.getItemCount());

  const menuItems = [
    { label: 'Shop', href: ROUTES.PRODUCTS },
    { label: 'Categories', href: ROUTES.CATEGORIES },
    { label: 'Gift Finder', href: ROUTES.GIFT_FINDER },
    { label: 'Blog', href: ROUTES.BLOG },
    { label: 'Contact', href: ROUTES.CONTACT },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-luxury-md">
      {/* Top Bar */}
      <div className="hidden border-b border-gray-200 bg-luxury-navy py-2 text-white sm:block">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm">
          🎁 Free Delivery on Orders Above AED 500 | Same-Day Delivery Available in Dubai
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={ROUTES.HOME} className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gradient-gold flex items-center justify-center text-white font-bold">
              V
            </div>
            <span className="hidden text-2xl font-bold text-luxury-navy sm:inline">Veloura</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden flex-1 mx-8 md:flex">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search gifts..."
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm placeholder-gray-400 focus:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
              />
              <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Search Mobile */}
            <button onClick={() => setSearchOpen(!searchOpen)} className="md:hidden p-2">
              <Search className="h-6 w-6 text-luxury-navy" />
            </button>

            {/* Wishlist */}
            <Link
              href={ROUTES.WISHLIST}
              className="relative p-2 hover:text-luxury-gold transition"
            >
              <Heart className="h-6 w-6 text-luxury-navy" />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-0 top-0 h-5 w-5 rounded-full bg-luxury-pink text-xs text-white flex items-center justify-center font-bold"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href={ROUTES.CART}
              className="relative p-2 hover:text-luxury-gold transition"
            >
              <ShoppingCart className="h-6 w-6 text-luxury-navy" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-0 top-0 h-5 w-5 rounded-full bg-luxury-pink text-xs text-white flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            {/* User Account */}
            <Link
              href={session ? ROUTES.DASHBOARD : ROUTES.LOGIN}
              className="hidden p-2 hover:text-luxury-gold transition sm:block"
            >
              <User className="h-6 w-6 text-luxury-navy" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-luxury-navy" />
              ) : (
                <Menu className="h-6 w-6 text-luxury-navy" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {searchOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
            <div className="mt-4">
              <input
                type="text"
                placeholder="Search gifts..."
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm placeholder-gray-400"
              />
            </div>
          </motion.div>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-8 mt-4 border-t border-gray-100 pt-4">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-luxury-navy hover:text-luxury-gold transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-gray-100"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-sm font-medium text-luxury-navy hover:text-luxury-gold transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={session ? ROUTES.DASHBOARD : ROUTES.LOGIN}
              className="block py-2 text-sm font-medium text-luxury-navy hover:text-luxury-gold transition"
            >
              {session ? 'Dashboard' : 'Login'}
            </Link>
          </div>
        </motion.nav>
      )}
    </header>
  );
}
