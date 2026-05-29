'use client';

import React from 'react';
import Link from 'next/link';
import { ROUTES, SOCIAL_LINKS, APP_CONFIG } from '@/utils/constants';
import {
  Instagram,
  Facebook,
  Twitter,
  Heart,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const footerLinks = {
    Shop: [
      { label: 'New Arrivals', href: ROUTES.PRODUCTS },
      { label: 'Best Sellers', href: ROUTES.PRODUCTS },
      { label: 'Sale', href: ROUTES.PRODUCTS },
      { label: 'Gift Cards', href: ROUTES.PRODUCTS },
    ],
    Company: [
      { label: 'About Us', href: ROUTES.ABOUT },
      { label: 'Blog', href: ROUTES.BLOG },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
    Support: [
      { label: 'FAQ', href: ROUTES.FAQ },
      { label: 'Contact Us', href: ROUTES.CONTACT },
      { label: 'Shipping Info', href: '#' },
      { label: 'Returns', href: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: ROUTES.PRIVACY },
      { label: 'Terms & Conditions', href: ROUTES.TERMS },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Sitemap', href: '#' },
    ],
  };

  return (
    <footer className="bg-luxury-navy text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-gold border-b border-luxury-gold/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 items-center">
            <div>
              <h3 className="text-2xl font-bold text-luxury-navy">Subscribe to Our Newsletter</h3>
              <p className="mt-2 text-sm text-luxury-navy/80">
                Get exclusive offers and updates delivered to your inbox
              </p>
            </div>
            <form onSubmit={handleSubscribe}>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-lg bg-white px-4 py-2 text-luxury-navy placeholder-gray-400 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="rounded-lg bg-luxury-navy px-6 py-2 font-semibold text-white hover:bg-luxury-navy/90 transition"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 text-sm text-luxury-navy font-semibold">
                  ✓ Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-5 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-full bg-luxury-gold flex items-center justify-center text-luxury-navy font-bold">
                V
              </div>
              <span className="text-xl font-bold">Veloura</span>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Premium gifts for every occasion in Dubai and UAE
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+971-4-VELOURA</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>{APP_CONFIG.email}</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-300 hover:text-luxury-gold transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a href={SOCIAL_LINKS.instagram} className="hover:text-luxury-gold transition">
                <Instagram className="h-6 w-6" />
              </a>
              <a href={SOCIAL_LINKS.facebook} className="hover:text-luxury-gold transition">
                <Facebook className="h-6 w-6" />
              </a>
              <a href={SOCIAL_LINKS.twitter} className="hover:text-luxury-gold transition">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-luxury-pink" />
              <span>in Dubai</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Veloura. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
