'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import { ROUTES } from '@/utils/constants';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const wishlistStore = useWishlistStore();
  const cartStore = useCartStore();
  const isInWishlist = wishlistStore.isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    cartStore.addItem(product, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInWishlist) {
      wishlistStore.removeItem(product.id);
    } else {
      wishlistStore.addItem(product);
    }
  };

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? calculateDiscount(product.compareAtPrice, product.price)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link href={ROUTES.PRODUCT(product.slug)}>
        <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square">
          {/* Product Image */}
          {!imageError && product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition duration-300"
              onError={() => setImageError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400">No Image</span>
            </div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-3 right-3 bg-luxury-pink text-white px-3 py-1 rounded-full text-sm font-semibold"
            >
              -{discount}%
            </motion.div>
          )}

          {/* New Badge */}
          {product.isNew && (
            <div className="absolute top-3 left-3 bg-luxury-navy text-white px-3 py-1 rounded-full text-sm font-semibold">
              New
            </div>
          )}

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWishlist}
              className={`p-2 rounded-full ${
                isInWishlist
                  ? 'bg-luxury-pink text-white'
                  : 'bg-white text-luxury-navy hover:bg-luxury-pink hover:text-white'
              } transition`}
            >
              <Heart className="h-5 w-5 fill-current" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="p-2 rounded-full bg-luxury-gold text-white hover:bg-luxury-gold/90 transition"
            >
              <ShoppingCart className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full bg-white text-luxury-navy hover:bg-luxury-gold hover:text-white transition"
            >
              <Eye className="h-5 w-5" />
            </motion.button>
          </div>

          {/* Stock Status */}
          {product.quantity <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          <h3 className="font-semibold text-luxury-navy line-clamp-2 group-hover:text-luxury-gold transition">
            {product.name}
          </h3>

          {product.description && (
            <p className="text-sm text-gray-600 line-clamp-1">{product.description}</p>
          )}

          {/* Pricing */}
          <div className="flex items-center gap-2 pt-2">
            <span className="text-lg font-bold text-luxury-gold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            disabled={product.quantity <= 0}
            className="w-full mt-3 py-2 bg-luxury-navy text-white rounded-lg font-semibold hover:bg-luxury-navy/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Add to Cart
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
}
