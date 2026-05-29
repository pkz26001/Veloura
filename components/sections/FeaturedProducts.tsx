'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ROUTES } from '@/utils/constants';
import { ProductCard } from '@/components/products/ProductCard';
import type { Product } from '@/types';
import { ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
  products: Product[];
  title?: string;
  description?: string;
}

export function FeaturedProducts({
  products,
  title = 'Featured Collection',
  description = 'Discover our handpicked selection of premium gifts',
}: FeaturedProductsProps) {
  return (
    <section className="py-16 bg-luxury-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-luxury-navy mb-4">{title}</h2>
          <p className="text-gray-600 max-w-2xl">{description}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href={ROUTES.PRODUCTS}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-luxury-navy text-luxury-navy rounded-lg font-semibold hover:bg-luxury-navy hover:text-white transition"
          >
            View All Products
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
