# 📁 Veloura Project Structure

Complete file structure and description of all components, pages, and utilities in the Veloura eCommerce platform.

## Directory Tree

```
veloura/
│
├── app/                                    # Next.js 15 App Router
│   ├── api/
│   │   ├── auth/
│   │   │   └── route.ts                   # NextAuth configuration
│   │   ├── products/
│   │   │   ├── route.ts                   # GET products with filtering
│   │   │   └── [id]/
│   │   │       └── route.ts               # GET single product
│   │   ├── orders/
│   │   │   ├── route.ts                   # POST/GET orders
│   │   │   └── [id]/
│   │   │       └── route.ts               # GET/PUT order details
│   │   ├── cart/
│   │   │   ├── route.ts                   # Cart operations
│   │   │   └── [id]/
│   │   │       └── route.ts               # Update/delete cart item
│   │   ├── wishlist/
│   │   │   └── route.ts                   # Wishlist operations
│   │   ├── categories/
│   │   │   └── route.ts                   # GET categories
│   │   ├── reviews/
│   │   │   └── route.ts                   # POST/GET reviews
│   │   ├── coupons/
│   │   │   └── route.ts                   # Validate coupons
│   │   ├── webhooks/
│   │   │   ├── stripe.ts                  # Stripe webhook
│   │   │   └── paypal.ts                  # PayPal webhook
│   │   └── health/
│   │       └── route.ts                   # Health check endpoint
│   │
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx                   # Login page
│   │   ├── register/
│   │   │   └── page.tsx                   # Registration page
│   │   ├── forgot-password/
│   │   │   └── page.tsx                   # Password reset request
│   │   └── reset-password/
│   │       └── page.tsx                   # Password reset form
│   │
│   ├── products/
│   │   ├── page.tsx                       # Products listing page
│   │   ├── [slug]/
│   │   │   └── page.tsx                   # Product detail page
│   │   └── layout.tsx                     # Products layout
│   │
│   ├── categories/
│   │   ├── page.tsx                       # All categories
│   │   ├── [slug]/
│   │   │   └── page.tsx                   # Category products
│   │   └── layout.tsx                     # Categories layout
│   │
│   ├── cart/
│   │   ├── page.tsx                       # Shopping cart page
│   │   └── layout.tsx                     # Cart layout
│   │
│   ├── checkout/
│   │   ├── page.tsx                       # Checkout flow
│   │   └── layout.tsx                     # Checkout layout
│   │
│   ├── wishlist/
│   │   ├── page.tsx                       # Wishlist page
│   │   └── layout.tsx                     # Wishlist layout
│   │
│   ├── dashboard/
│   │   ├── page.tsx                       # Dashboard home
│   │   ├── orders/
│   │   │   ├── page.tsx                   # Order history
│   │   │   └── [id]/
│   │   │       └── page.tsx               # Order details
│   │   ├── addresses/
│   │   │   └── page.tsx                   # Address management
│   │   ├── profile/
│   │   │   └── page.tsx                   # Profile settings
│   │   ├── wishlist/
│   │   │   └── page.tsx                   # Wishlist dashboard
│   │   └── layout.tsx                     # Dashboard layout
│   │
│   ├── admin/
│   │   ├── page.tsx                       # Admin dashboard
│   │   ├── products/
│   │   │   ├── page.tsx                   # Product management
│   │   │   ├── new/
│   │   │   │   └── page.tsx               # Add product
│   │   │   └── [id]/
│   │   │       └── page.tsx               # Edit product
│   │   ├── orders/
│   │   │   ├── page.tsx                   # Order management
│   │   │   └── [id]/
│   │   │       └── page.tsx               # Order details
│   │   ├── users/
│   │   │   └── page.tsx                   # User management
│   │   ├── coupons/
│   │   │   ├── page.tsx                   # Coupon management
│   │   │   └── new/
│   │   │       └── page.tsx               # Create coupon
│   │   ├── analytics/
│   │   │   └── page.tsx                   # Analytics dashboard
│   │   └── layout.tsx                     # Admin layout
│   │
│   ├── gift-finder/
│   │   ├── page.tsx                       # AI Gift Finder wizard
│   │   └── results/
│   │       └── page.tsx                   # Gift recommendations
│   │
│   ├── blog/
│   │   ├── page.tsx                       # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx                   # Blog post
│   │
│   ├── faq/
│   │   └── page.tsx                       # FAQ page
│   │
│   ├── contact/
│   │   └── page.tsx                       # Contact form
│   │
│   ├── about/
│   │   └── page.tsx                       # About us page
│   │
│   ├── privacy/
│   │   └── page.tsx                       # Privacy policy
│   │
│   ├── terms/
│   │   └── page.tsx                       # Terms & conditions
│   │
│   ├── layout.tsx                         # Root layout
│   └── page.tsx                           # Homepage
│
├── components/                            # React components
│   ├── layout/
│   │   ├── Header.tsx                     # Header/navigation
│   │   ├── Footer.tsx                     # Footer
│   │   ├── Sidebar.tsx                    # Sidebar (admin)
│   │   └── Navigation.tsx                 # Navigation menu
│   │
│   ├── products/
│   │   ├── ProductCard.tsx               # Product card component
│   │   ├── ProductGrid.tsx               # Products grid
│   │   ├── ProductDetails.tsx            # Detailed product view
│   │   ├── ProductGallery.tsx            # Image gallery
│   │   └── RelatedProducts.tsx           # Related items
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx               # Hero banner
│   │   ├── CategoriesSection.tsx         # Categories showcase
│   │   ├── FeaturedProducts.tsx          # Featured items
│   │   ├── TestimonialsSection.tsx       # Customer testimonials
│   │   ├── NewsletterSection.tsx         # Newsletter signup
│   │   └── CTASection.tsx                # Call-to-action
│   │
│   ├── cart/
│   │   ├── CartItem.tsx                  # Cart item row
│   │   ├── CartSummary.tsx               # Order summary
│   │   ├── EmptyCart.tsx                 # Empty state
│   │   └── CartActions.tsx               # Cart buttons
│   │
│   ├── checkout/
│   │   ├── ShippingForm.tsx              # Shipping address form
│   │   ├── BillingForm.tsx               # Billing address form
│   │   ├── PaymentForm.tsx               # Payment method selection
│   │   ├── OrderReview.tsx               # Order confirmation
│   │   └── SuccessMessage.tsx            # Success notification
│   │
│   ├── auth/
│   │   ├── LoginForm.tsx                 # Login form
│   │   ├── RegisterForm.tsx              # Registration form
│   │   ├── ForgotPasswordForm.tsx        # Password reset form
│   │   └── OTPVerification.tsx           # OTP verification
│   │
│   ├── dashboard/
│   │   ├── OrderHistory.tsx              # Order list
│   │   ├── AddressManager.tsx            # Address management
│   │   ├── ProfileForm.tsx               # Profile editor
│   │   └── WishlistView.tsx              # Wishlist viewer
│   │
│   ├── admin/
│   │   ├── ProductForm.tsx               # Product editor
│   │   ├── OrderManager.tsx              # Order handler
│   │   ├── UserManager.tsx               # User management
│   │   ├── Analytics.tsx                 # Analytics charts
│   │   └── CouponForm.tsx                # Coupon creator
│   │
│   └── ui/
│       ├── Button.tsx                    # Button variants
│       ├── Input.tsx                     # Form inputs
│       ├── Modal.tsx                     # Modal dialog
│       ├── Loading.tsx                   # Loading spinner
│       ├── Toast.tsx                     # Toast notification
│       ├── Badge.tsx                     # Badge component
│       ├── Card.tsx                      # Card wrapper
│       └── Pagination.tsx                # Pagination control
│
├── hooks/                                # Custom React hooks
│   ├── useAuth.ts                        # Authentication hook
│   ├── useCart.ts                        # Cart management hook
│   ├── useWishlist.ts                    # Wishlist hook
│   ├── useAnimation.ts                   # Animation hook
│   ├── useScrollToTop.ts                 # Scroll handler
│   ├── useFetch.ts                       # Data fetching
│   ├── useLocalStorage.ts                # Local storage helper
│   ├── useDebounce.ts                    # Debounce hook
│   └── index.ts                          # Export all hooks
│
├── lib/
│   ├── prisma.ts                         # Prisma client
│   ├── auth.ts                           # NextAuth config
│   ├── stripe.ts                         # Stripe integration
│   ├── paypal.ts                         # PayPal integration
│   ├── cloudinary.ts                     # Cloudinary config
│   ├── email.ts                          # Email service
│   ├── redis.ts                          # Redis client
│   └── validators.ts                     # Data validators
│
├── store/                                # Zustand stores
│   ├── cartStore.ts                      # Cart state
│   ├── wishlistStore.ts                  # Wishlist state
│   ├── userStore.ts                      # User state
│   ├── filterStore.ts                    # Filter state
│   └── index.ts                          # Export all stores
│
├── prisma/
│   ├── schema.prisma                     # Database schema
│   ├── seed.ts                           # Seed script
│   ├── migrations/                       # Database migrations
│   └── .gitignore                        # Prisma gitignore
│
├── public/                               # Static assets
│   ├── images/
│   │   ├── hero/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── testimonials/
│   │   └── icons/
│   ├── favicon.ico                       # Favicon
│   └── robots.txt                        # SEO robots
│
├── styles/
│   ├── globals.css                       # Global styles
│   ├── animations.css                    # Animation definitions
│   └── variables.css                     # CSS variables
│
├── types/
│   ├── index.ts                          # All type definitions
│   ├── api.ts                            # API types
│   ├── models.ts                         # Database model types
│   └── forms.ts                          # Form types
│
├── utils/
│   ├── constants.ts                      # App constants
│   ├── helpers.ts                        # Utility functions
│   ├── validators.ts                     # Validation functions
│   ├── formatters.ts                     # Format functions
│   ├── analytics.ts                      # Analytics helpers
│   └── errors.ts                         # Error handling
│
├── .github/
│   ├── workflows/
│   │   ├── build.yml                     # Build & test workflow
│   │   ├── deploy.yml                    # Deployment workflow
│   │   └── performance.yml               # Performance monitoring
│   └── ISSUE_TEMPLATE/                   # Issue templates
│
├── docker/
│   ├── Dockerfile                        # Production Dockerfile
│   ├── Dockerfile.dev                    # Development Dockerfile
│   └── .dockerignore                     # Docker ignore file
│
├── scripts/
│   ├── setup.sh                          # Initial setup script
│   ├── migrate.sh                        # Migration script
│   ├── seed.sh                           # Seed script
│   └── deploy.sh                         # Deployment script
│
├── Configuration Files
│   ├── package.json                      # Dependencies & scripts
│   ├── tsconfig.json                     # TypeScript config
│   ├── next.config.js                    # Next.js config
│   ├── tailwind.config.ts                # Tailwind config
│   ├── postcss.config.js                 # PostCSS config
│   ├── .prettierrc                       # Prettier config
│   ├── .eslintrc.json                    # ESLint config
│   ├── .env.example                      # Environment template
│   ├── .gitignore                        # Git ignore
│   └── middleware.ts                     # Route middleware
│
├── Documentation
│   ├── README.md                         # Main README
│   ├── DEPLOYMENT.md                     # Deployment guide
│   ├── STRUCTURE.md                      # This file
│   ├── CONTRIBUTING.md                   # Contribution guide
│   ├── API.md                            # API documentation
│   └── CHANGELOG.md                      # Version history
│
├── docker-compose.yml                    # Docker compose config
├── Dockerfile                            # Production docker image
└── .env.example                          # Environment variables
```

## Key Directories Explained

### `/app` - Next.js App Router
- Server components and page routes
- API routes using Route Handlers
- Layout hierarchies
- Special files like layout.tsx, error.tsx

### `/components` - Reusable React Components
- Layout components (Header, Footer)
- Feature components (ProductCard, Cart)
- UI components (Button, Modal, Input)
- Page sections (Hero, CTA, Features)

### `/hooks` - Custom React Hooks
- Authentication (useAuth)
- State management (useCart, useWishlist)
- Utilities (useDebounce, useAnimation)
- Data fetching (useFetch)

### `/lib` - Business Logic & Integrations
- Database client (Prisma)
- Authentication (NextAuth)
- Payment processors (Stripe, PayPal)
- Email service
- Validation & formatting

### `/store` - State Management (Zustand)
- Cart state
- Wishlist state
- User preferences
- Filter state

### `/prisma` - Database
- Schema definition
- Seed data
- Migrations
- Database models

### `/types` - TypeScript Definitions
- API types
- Form types
- Database model types
- Custom interfaces

### `/utils` - Helper Functions
- Constants (Routes, Colors, Config)
- String formatting (capitalize, truncate)
- Number formatting (prices, discounts)
- Validation functions
- Error handling

## File Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth.ts`)
- **API Routes**: lowercase with brackets for dynamic (e.g., `[id].ts`)
- **Pages**: lowercase directory matching route (e.g., `products/page.tsx`)
- **Utilities**: camelCase (e.g., `helpers.ts`)
- **Types**: PascalCase (e.g., `Product.ts`)

## Build Output Structure

```
.next/
├── static/          # Optimized JavaScript bundles
├── server/          # Server-side code
├── cache/           # Build cache
└── image-manifest.json
```

## Total File Count

- **Pages**: ~25
- **Components**: ~40
- **API Routes**: ~20
- **Hooks**: ~10
- **Utilities**: ~5
- **Configuration**: ~10
- **Database**: 1 schema + migrations
- **Styles**: 3 CSS files
- **Documentation**: 4 markdown files

**Total: ~118 files** (excluding node_modules and .next)

## Getting Started with Structure

1. **New Pages**: Add to `/app` directory following Next.js conventions
2. **New Components**: Add to `/components` with appropriate subdirectory
3. **New Hooks**: Add to `/hooks` directory
4. **New API Endpoints**: Add to `/app/api` directory
5. **Database Changes**: Update `/prisma/schema.prisma`
6. **Styling**: Use Tailwind classes or update `/styles/globals.css`

## Best Practices

- Keep components focused and single-responsibility
- Use TypeScript for type safety
- Follow naming conventions consistently
- Keep business logic in `/lib` and `/utils`
- Use hooks for state and side effects
- Organize imports with absolute paths (`@/`)
- Comment complex logic and algorithms
- Keep API routes lean and focused
