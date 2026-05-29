'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ROUTES } from '@/utils/constants';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-luxury-ivory via-white to-luxury-gold/10 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Background Shapes */}
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-luxury-gold/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-luxury-pink/20 blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 h-screen flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-3xl mx-auto"
        >
          {/* Subtitle */}
          <motion.div
            variants={itemVariants}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-luxury-gold/20 text-luxury-gold font-semibold text-sm">
              ✨ Premium Gifting Experience
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-luxury-navy mb-6 leading-tight"
          >
            Luxury Gifts for Every
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold to-luxury-pink">
              Occasion
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            Discover curated premium gifts for Dubai and UAE. From exquisite flowers to luxury watches,
            find the perfect present for your loved ones.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link
              href={ROUTES.PRODUCTS}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition"
            >
              Explore Collection
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href={ROUTES.GIFT_FINDER}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-luxury-navy text-luxury-navy rounded-lg font-semibold hover:bg-luxury-navy/5 transition"
            >
              Use Gift Finder
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-8 justify-center mt-16"
          >
            {[
              { value: '10K+', label: 'Products' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-luxury-gold">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute right-10 top-20 text-6xl hidden md:block"
        >
          🎁
        </motion.div>
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
          className="absolute left-10 bottom-20 text-6xl hidden md:block"
        >
          💝
        </motion.div>
      </div>
    </section>
  );
}
