'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ROUTES } from '@/utils/constants';
import {
  Flower,
  Cake,
  Gift,
  Watch,
  Gem,
  Heart,
  Zap,
  ShoppingBag,
} from 'lucide-react';

const categories = [
  {
    name: 'Flowers',
    icon: Flower,
    color: 'from-pink-400 to-pink-600',
    slug: 'flowers',
  },
  {
    name: 'Cakes',
    icon: Cake,
    color: 'from-yellow-400 to-yellow-600',
    slug: 'cakes',
  },
  {
    name: 'Chocolates',
    icon: Gift,
    color: 'from-amber-400 to-amber-600',
    slug: 'chocolates',
  },
  {
    name: 'Hampers',
    icon: ShoppingBag,
    color: 'from-purple-400 to-purple-600',
    slug: 'luxury-hampers',
  },
  {
    name: 'Perfumes',
    icon: Zap,
    color: 'from-blue-400 to-blue-600',
    slug: 'perfumes',
  },
  {
    name: 'Watches',
    icon: Watch,
    color: 'from-gray-400 to-gray-600',
    slug: 'luxury-watches',
  },
  {
    name: 'Jewelry',
    icon: Gem,
    color: 'from-orange-400 to-orange-600',
    slug: 'jewelry',
  },
  {
    name: 'Romance',
    icon: Heart,
    color: 'from-red-400 to-red-600',
    slug: 'anniversary-gifts',
  },
];

export function CategoriesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-luxury-navy mb-4">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated collections for every occasion
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={ROUTES.CATEGORY(category.slug)}>
                  <div className="group cursor-pointer">
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      transition={{ duration: 0.3 }}
                      className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 mb-4 flex items-center justify-center aspect-square text-white shadow-luxury-md group-hover:shadow-luxury-lg transition`}
                    >
                      <Icon className="h-12 w-12" />
                    </motion.div>
                    <h3 className="font-semibold text-center text-luxury-navy group-hover:text-luxury-gold transition">
                      {category.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
