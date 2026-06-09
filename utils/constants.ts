// Application Routes
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  CART: '/cart',
  WISHLIST: '/wishlist',
  CHECKOUT: '/checkout',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/dashboard/profile',
  ORDERS: '/dashboard/orders',
  ADMIN: '/admin',
  CATEGORIES: '/categories',
  GIFT_FINDER: '/gift-finder',
  BLOG: '/blog',
  CONTACT: '/contact',
  ABOUT: '/about',
  FAQ: '/faq',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  ERROR: '/error',
} as const;

// Application Configuration
export const APP_CONFIG = {
  name: 'Veloura',
  description: 'Premium eCommerce gift platform for UAE',
  url: 'https://veloura.ae',
  supportEmail: 'support@veloura.ae',
  supportPhone: '+971-4-VELOURA',
} as const;

// Currency Configuration
export const CURRENCY = {
  code: 'AED',
  symbol: 'د.إ',
  locale: 'en-AE',
} as const;

// Social Links
export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/veloura',
  instagram: 'https://instagram.com/veloura',
  twitter: 'https://twitter.com/veloura',
  whatsapp: 'https://wa.me/971',
} as const;

// Delivery Options
export const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard (1-2 days)', price: 20 },
  { id: 'express', label: 'Express (Same Day)', price: 50 },
  { id: 'overnight', label: 'Overnight', price: 80 },
  { id: 'pickup', label: 'Store Pickup', price: 0 },
] as const;

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
  { id: 'applePay', label: 'Apple Pay', icon: '🍎' },
  { id: 'googlePay', label: 'Google Pay', icon: '🔵' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
] as const;

// Occasions
export const OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding',
  'Engagement',
  'Baby Shower',
  'Congratulations',
  'Get Well Soon',
  'Sympathy',
  'Graduation',
  'Eid',
  'Christmas',
  'New Year',
  'Valentine\'s Day',
  'Mother\'s Day',
  'Father\'s Day',
  'Corporate',
] as const;

// Product Categories
export const CATEGORIES = [
  { id: 'flowers', name: 'Flowers', slug: 'flowers' },
  { id: 'cakes', name: 'Cakes', slug: 'cakes' },
  { id: 'chocolates', name: 'Chocolates', slug: 'chocolates' },
  { id: 'hampers', name: 'Hampers', slug: 'hampers' },
  { id: 'perfumes', name: 'Perfumes', slug: 'perfumes' },
  { id: 'jewelry', name: 'Jewelry', slug: 'jewelry' },
  { id: 'watches', name: 'Watches', slug: 'watches' },
  { id: 'personalized', name: 'Personalized', slug: 'personalized' },
] as const;

// Tax Rates
export const TAX_RATE = 0.05; // 5% VAT

// Discount Rules
export const DISCOUNT_RULES = {
  freeDelivery: 500, // Free delivery above AED 500
  loyaltyPointsPerAED: 0.1, // 1 point per 10 AED spent
} as const;
