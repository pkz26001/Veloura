'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CATEGORIES, ROUTES } from '@/utils/constants';
import { ArrowRight } from 'lucide-react';

export function CategoriesSection() {
  const categoryEmojis: Record<string, string> = {
    flowers: '🌹',
    cakes: '🎂',
    chocolates: '🍫',
    hampers: '🎁',
    perfumes: '💐',
    jewelry: '💍',
    watches: '⌚',
    personalized: '✨',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-16 bg-luxury-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-luxury-navy mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our curated collection organized by gift type
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {CATEGORIES.map((category) => (
            <motion.div key={category.id} variants={itemVariants}>
              <Link href={`${ROUTES.PRODUCTS}?category=${category.slug}`}>
                <div className="bg-white rounded-lg p-8 text-center hover:shadow-lg hover:-translate-y-2 transition-all cursor-pointer group">
                  {/* Icon */}
                  <div className="text-5xl mb-4 inline-block group-hover:scale-110 transition-transform">
                    {categoryEmojis[category.id as keyof typeof categoryEmojis] || '🎁'}
                  </div>

                  {/* Name */}
                  <h3 className="text-xl font-bold text-luxury-navy mb-2">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4">
                    Perfect for any occasion
                  </p>

                  {/* Link */}
                  <div className="flex items-center justify-center gap-2 text-luxury-gold font-semibold group-hover:gap-3 transition-all">
                    Shop Now
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
