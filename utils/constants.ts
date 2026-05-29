export const APP_CONFIG = {
  name: 'Veloura',
  description: 'Premium eCommerce gift platform for Dubai',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  email: 'support@veloura.ae',
  phone: '+971-4-VELOURA',
};

export const COLORS = {
  primary: '#C8A96A',
  secondary: '#0F172A',
  accent: '#E11D48',
  background: '#F8F5F0',
  foreground: '#1E293B',
};

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT: (slug: string) => `/products/${slug}`,
  CATEGORIES: '/categories',
  CATEGORY: (slug: string) => `/categories/${slug}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  WISHLIST: '/wishlist',
  DASHBOARD: '/dashboard',
  ORDERS: '/dashboard/orders',
  ORDER: (id: string) => `/dashboard/orders/${id}`,
  PROFILE: '/dashboard/profile',
  ADDRESSES: '/dashboard/addresses',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: (token: string) => `/auth/reset-password?token=${token}`,
  GIFT_FINDER: '/gift-finder',
  BLOG: '/blog',
  BLOG_POST: (slug: string) => `/blog/${slug}`,
  FAQ: '/faq',
  CONTACT: '/contact',
  ABOUT: '/about',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  ADMIN: '/admin',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_USERS: '/admin/users',
  ADMIN_COUPONS: '/admin/coupons',
};

export const PAYMENT_METHODS = {
  CREDIT_CARD: 'CREDIT_CARD',
  DEBIT_CARD: 'DEBIT_CARD',
  PAYPAL: 'PAYPAL',
  APPLE_PAY: 'APPLE_PAY',
  GOOGLE_PAY: 'GOOGLE_PAY',
  CASH_ON_DELIVERY: 'CASH_ON_DELIVERY',
  BANK_TRANSFER: 'BANK_TRANSFER',
};

export const ORDER_STATUSES = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  RETURNED: 'RETURNED',
};

export const SHIPPING_METHODS = {
  STANDARD: { name: 'Standard Delivery', price: 20, days: '1-2' },
  EXPRESS: { name: 'Express Delivery', price: 50, days: 'Same Day' },
  OVERNIGHT: { name: 'Overnight Delivery', price: 80, days: 'Overnight' },
  SAME_DAY: { name: 'Same Day Delivery', price: 150, days: 'Same Day' },
  PICKUP: { name: 'Store Pickup', price: 0, days: '2-3 hours' },
};

export const TAX_RATE = 0.05; // 5% VAT

export const PAGINATION = {
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100,
};

export const AI_GIFT_FINDER_CATEGORIES = [
  { id: '1', label: 'Birthday', emoji: '🎂' },
  { id: '2', label: 'Anniversary', emoji: '💑' },
  { id: '3', label: 'Wedding', emoji: '💍' },
  { id: '4', label: 'Corporate', emoji: '💼' },
  { id: '5', label: 'Eid', emoji: '🎉' },
  { id: '6', label: 'Ramadan', emoji: '🌙' },
  { id: '7', label: 'Just Because', emoji: '💝' },
];

export const BUDGET_RANGES = [
  { id: '1', label: 'Under AED 200', min: 0, max: 200 },
  { id: '2', label: 'AED 200 - 500', min: 200, max: 500 },
  { id: '3', label: 'AED 500 - 1000', min: 500, max: 1000 },
  { id: '4', label: 'AED 1000+', min: 1000, max: Infinity },
];

export const RECIPIENT_TYPES = [
  { id: '1', label: 'Wife/Girlfriend', emoji: '👰' },
  { id: '2', label: 'Husband/Boyfriend', emoji: '🤵' },
  { id: '3', label: 'Mother', emoji: '👩' },
  { id: '4', label: 'Father', emoji: '👨' },
  { id: '5', label: 'Sister', emoji: '👧' },
  { id: '6', label: 'Brother', emoji: '👦' },
  { id: '7', label: 'Friend', emoji: '👫' },
  { id: '8', label: 'Colleague', emoji: '🤝' },
];

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/veloura.ae',
  facebook: 'https://facebook.com/veloura.ae',
  tiktok: 'https://tiktok.com/@veloura.ae',
  twitter: 'https://twitter.com/veloura_ae',
  whatsapp: 'https://wa.me/971501234567',
};

export const EMIRATES = [
  { code: 'DXB', name: 'Dubai', area: 'Dubai Emirate' },
  { code: 'AUH', name: 'Abu Dhabi', area: 'Abu Dhabi Emirate' },
  { code: 'SHJ', name: 'Sharjah', area: 'Sharjah Emirate' },
  { code: 'AJM', name: 'Ajman', area: 'Ajman Emirate' },
  { code: 'RK', name: 'Ras Al Khaimah', area: 'RAK' },
  { code: 'FUJ', name: 'Fujairah', area: 'Fujairah Emirate' },
  { code: 'UM', name: 'Umm Al Quwain', area: 'UAQ' },
];
