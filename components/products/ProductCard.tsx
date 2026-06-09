'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { Product } from '@/types';
import { formatPrice } from '@/utils/helpers';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem: addToCart } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        id: product.id,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        addedAt: new Date(),
      });
    }
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden bg-luxury-ivory h-56">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/300x300?text=Product';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
              No Image
            </div>
          )}

          {/* Badge */}
          {product.isOnSale && (
            <div className="absolute top-3 right-3 bg-luxury-pink text-white px-3 py-1 rounded-full text-sm font-semibold">
              Sale
            </div>
          )}
          {product.isNew && (
            <div className="absolute top-3 left-3 bg-luxury-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
              New
            </div>
          )}

          {/* Overlay Actions */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4"
            >
              <button
                onClick={handleAddToCart}
                className="bg-luxury-gold hover:bg-luxury-gold/90 text-white p-3 rounded-full transition"
                title="Add to cart"
              >
                <ShoppingCart className="h-6 w-6" />
              </button>
              <button
                className="bg-white hover:bg-gray-100 text-luxury-navy p-3 rounded-full transition"
                title="Quick view"
              >
                <Eye className="h-6 w-6" />
              </button>
            </motion.div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className="absolute bottom-3 right-3 bg-white hover:bg-luxury-ivory p-2 rounded-full transition"
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={`h-5 w-5 transition ${
                inWishlist
                  ? 'fill-luxury-pink text-luxury-pink'
                  : 'text-gray-400 hover:text-luxury-pink'
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">{product.name.split(' ')[0]}</p>
          <h3 className="font-semibold text-luxury-navy mb-2 line-clamp-2 text-sm">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-luxury-gold">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="text-xs">
            {product.quantity > 0 ? (
              <span className="text-green-600 font-semibold">In Stock</span>
            ) : (
              <span className="text-red-600 font-semibold">Out of Stock</span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
