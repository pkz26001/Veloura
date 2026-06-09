// Product Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  descriptionLong?: string;
  price: number;
  compareAtPrice?: number;
  cost?: number;
  image?: string;
  images?: string[];
  categoryId: string;
  tags?: string[];
  sku: string;
  barcode?: string;
  quantity: number;
  trackInventory: boolean;
  lowStockAlert: number;
  isPersonalizable: boolean;
  personalizationText?: string;
  weight?: number;
  dimensions?: string;
  requiresRefrigeration: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  isOnSale: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// Cart Types
export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  personalizationText?: string;
  selectedVariants?: Record<string, string>;
  product?: Product;
  addedAt: Date;
  updatedAt: Date;
}

// User Types
export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: string;
  isActive: boolean;
  role: 'USER' | 'ADMIN' | 'VENDOR';
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  subtotal: number;
  tax: number;
  shippingCost: number;
  discountAmount: number;
  total: number;
  items?: any[];
  billingAddress?: Record<string, any>;
  shippingAddress?: Record<string, any>;
  customerEmail?: string;
  customerPhone?: string;
  shippingMethod?: string;
  trackingNumber?: string;
  estimatedDelivery?: Date;
  couponCode?: string;
  paymentMethod?: string;
  paymentStatus?: string;
  paymentIntentId?: string;
  status?: string;
  notes?: string;
  cancelReason?: string;
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
  cancelledAt?: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

// Filter Types
export interface ProductFilter {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  searchTerm?: string;
  sortBy?: 'newest' | 'price-low' | 'price-high' | 'popular';
  page?: number;
  limit?: number;
}
