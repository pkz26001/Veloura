export type UserRole = 'USER' | 'ADMIN' | 'VENDOR';

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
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
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  descriptionLong?: string;
  price: number;
  compareAtPrice?: number;
  image?: string;
  images?: string[];
  categoryId: string;
  sku: string;
  quantity: number;
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  isOnSale: boolean;
  isPersonalizable: boolean;
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  personalizationText?: string;
  selectedVariants?: Record<string, string>;
  product?: Product;
  addedAt: Date;
}

export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  product?: Product;
  addedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  subtotal: number;
  tax: number;
  shippingCost: number;
  discountAmount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  items?: OrderItem[];
  customerEmail: string;
  customerPhone: string;
  billingAddress: Address;
  shippingAddress: Address;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Address {
  id?: string;
  title: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  streetAddress: string;
  buildingNumber?: string;
  apartmentNumber?: string;
  city: string;
  emirate: string;
  country: string;
  postalCode?: string;
  isDefault?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  title?: string;
  comment?: string;
  isVerified: boolean;
  status: ReviewStatus;
  user?: User;
  createdAt: Date;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED_AMOUNT' | 'FREE_SHIPPING';
  discountValue: number;
  maxDiscount?: number;
  minimumPurchase?: number;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  startDate: Date;
  expiryDate: Date;
}

export interface ShoppingCart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  discountAmount: number;
  total: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED';

export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED' | 'CANCELLED' | 'REFUNDED';

export type PaymentMethod =
  | 'CREDIT_CARD'
  | 'DEBIT_CARD'
  | 'PAYPAL'
  | 'APPLE_PAY'
  | 'GOOGLE_PAY'
  | 'CASH_ON_DELIVERY'
  | 'BANK_TRANSFER';

export type ReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
  displayOrder: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  author?: string;
  tags?: string[];
  isPublished: boolean;
  publishedAt?: Date;
  createdAt: Date;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  name?: string;
  isSubscribed: boolean;
  subscribedAt: Date;
}

export interface AnalyticsEvent {
  event: string;
  data?: Record<string, any>;
  timestamp?: Date;
}
