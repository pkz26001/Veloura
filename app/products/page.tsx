'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/products/ProductCard';
import type { Product } from '@/types';

interface ProductsPageProps {
  searchParams?: {
    category?: string;
    sort?: string;
    page?: string;
  };
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    fetchProducts();
  }, [filter, sort]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/products?category=${filter}&sort=${sort}`
      );
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products || []);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-luxury-ivory py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-luxury-navy mb-4">Our Collection</h1>
          <p className="text-gray-600">
            Browse our premium selection of gifts for every occasion
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar - Filters */}
          <aside className="md:w-64 flex-shrink-0">
            <div className="space-y-6">
              {/* Filter Section */}
              <div>
                <h3 className="font-semibold text-luxury-navy mb-4">Category</h3>
                <div className="space-y-2">
                  {[
                    { label: 'All Products', value: 'all' },
                    { label: 'Flowers', value: 'flowers' },
                    { label: 'Cakes', value: 'cakes' },
                    { label: 'Chocolates', value: 'chocolates' },
                    { label: 'Hampers', value: 'hampers' },
                    { label: 'Perfumes', value: 'perfumes' },
                  ].map((cat) => (
                    <label key={cat.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat.value}
                        checked={filter === cat.value}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-gray-600">{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort Section */}
              <div>
                <h3 className="font-semibold text-luxury-navy mb-4">Sort By</h3>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-luxury-gold focus:outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="bg-gray-200 aspect-square rounded-lg animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
