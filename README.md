# 🎁 Veloura - Premium eCommerce Gift Platform for Dubai

A modern, high-performance luxury gift eCommerce platform designed for Dubai and UAE customers. Built with cutting-edge technologies and premium design patterns.

## 🌟 Features

### Shopping Experience
- **Premium Product Catalog** - 10,000+ luxury gift items
- **AI Gift Finder** - Personalized gift recommendations
- **Advanced Filtering** - Filter by category, price, occasion
- **Quick View** - Product preview without leaving page
- **Wishlist System** - Save favorite items
- **Recently Viewed** - Track browsing history

### Cart & Checkout
- **Smart Cart** - Persistent cart with local storage
- **Multiple Payment Methods**
  - Credit/Debit Card (Stripe)
  - PayPal
  - Apple Pay
  - Google Pay
  - Cash on Delivery
  - Bank Transfer
- **Order Tracking** - Real-time delivery updates
- **Coupon System** - Discount codes and promotions

### User Features
- **Authentication**
  - Email/Password login
  - Google OAuth
  - OTP verification
- **User Dashboard**
  - Order history
  - Address management
  - Wishlist management
  - Profile settings
- **Mobile Responsive** - Perfect on all devices

### Admin Dashboard
- **Product Management** - CRUD operations
- **Order Management** - Track and update orders
- **User Management** - Manage customers
- **Analytics** - Sales reports and insights
- **Coupon Management** - Create and manage promotions
- **Inventory Management** - Stock tracking

### Delivery Options
- Standard Delivery (1-2 business days) - AED 20
- Express Delivery (Same Day) - AED 50
- Overnight Delivery - AED 80
- Store Pickup (2-3 hours) - Free

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with server components
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **ShadCN UI** - Component library
- **Zustand** - State management
- **Vercel Image Optimization** - Fast images

### Backend
- **Next.js API Routes** - Serverless backend
- **Node.js** - Runtime environment
- **Prisma ORM** - Database management
- **NextAuth** - Authentication

### Database & Caching
- **PostgreSQL** - Primary database
- **Redis** - Caching layer
- **Prisma Client** - ORM

### Integrations
- **Stripe** - Payment processing
- **PayPal** - Payment gateway
- **Cloudinary** - Image management
- **OpenAI** - AI recommendations
- **SendGrid/Nodemailer** - Email service

### DevOps
- **Docker** - Containerization
- **GitHub Actions** - CI/CD pipeline
- **Vercel** - Deployment platform

## 📋 Project Structure

```
veloura/
├── app/
│   ├── api/                 # API routes
│   ├── auth/                # Authentication pages
│   ├── checkout/            # Checkout flow
│   ├── dashboard/           # User dashboard
│   ├── products/            # Product pages
│   ├── cart/                # Shopping cart
│   ├── wishlist/            # Wishlist page
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/
│   ├── layout/              # Header, Footer, Navigation
│   ├── products/            # Product components
│   ├── sections/            # Page sections
│   └── ui/                  # UI components
├── hooks/                   # Custom React hooks
├── lib/
│   ├── auth.ts             # Auth configuration
│   └── prisma.ts           # Prisma client
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Seed data
├── public/                  # Static assets
├── store/                   # Zustand stores
├── styles/                  # Global styles
├── types/                   # TypeScript types
├── utils/
│   ├── constants.ts        # App constants
│   └── helpers.ts          # Utility functions
├── .github/
│   └── workflows/          # CI/CD workflows
├── Dockerfile              # Docker configuration
├── docker-compose.yml      # Docker compose
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- PostgreSQL 12+
- Redis (optional, for caching)
- Environment variables configured

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/veloura.git
cd veloura
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

4. **Setup database**
```bash
# Create database
npm run db:push

# Seed initial data
npm run db:seed
```

5. **Run development server**
```bash
npm run dev
```

Visit `http://localhost:3000` to see your application.

### Docker Setup

```bash
# Build and start with Docker Compose
docker-compose up -d

# Run migrations
docker exec veloura-app npm run db:migrate

# Seed database
docker exec veloura-app npm run db:seed
```

## 📦 Key Dependencies

```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "typescript": "^5.3.3",
  "framer-motion": "^10.16.16",
  "gsap": "^3.12.2",
  "zustand": "^4.4.1",
  "@prisma/client": "^5.6.0",
  "next-auth": "^4.24.5",
  "stripe": "^13.10.0",
  "tailwindcss": "^3.3.6"
}
```

## 🔐 Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/veloura"
DIRECT_URL="postgresql://user:password@localhost:5432/veloura"

# Redis
REDIS_URL="redis://localhost:6379"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# OAuth
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# PayPal
PAYPAL_CLIENT_ID="..."
PAYPAL_CLIENT_SECRET="..."

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."

# Email
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"

# Admin
ADMIN_EMAIL="admin@veloura.ae"
ADMIN_PASSWORD="ChangeMe123!@"
```

## 🎨 Design System

### Color Palette
- **Primary Gold**: `#C8A96A` - Luxury and elegance
- **Secondary Navy**: `#0F172A` - Sophistication
- **Accent Pink**: `#E11D48` - Energy and passion
- **Background Ivory**: `#F8F5F0` - Clean and premium
- **Text Foreground**: `#1E293B` - Readability

### Typography
- **Sans Serif**: System fonts (clean and modern)
- **Font Weights**: 400, 500, 600, 700, 900
- **Line Heights**: 1, 1.25, 1.5, 1.75, 2

### Spacing System
- Base unit: 4px (multiples: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64)
- Gutter: 2rem (24px)
- Container max-width: 1280px

## 📱 Responsive Breakpoints

- Mobile: 0px - 639px
- Tablet: 640px - 1023px
- Desktop: 1024px+

## 🔄 API Endpoints

### Products
- `GET /api/products` - List products
- `GET /api/products/[id]` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/[id]` - Get order details
- `PUT /api/orders/[id]` - Update order status (admin)

### Categories
- `GET /api/categories` - List categories
- `GET /api/categories/[id]` - Get category

### Cart
- `POST /api/cart` - Add to cart
- `GET /api/cart` - Get cart items
- `DELETE /api/cart/[id]` - Remove from cart
- `PUT /api/cart/[id]` - Update cart item

## 📊 Database Schema

### Core Tables
- `users` - Customer accounts
- `products` - Product catalog
- `categories` - Product categories
- `orders` - Customer orders
- `orderItems` - Items in orders
- `cartItems` - Shopping cart
- `wishlistItems` - Saved items
- `reviews` - Product reviews
- `coupons` - Discount codes
- `addresses` - Shipping addresses

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Setup environment variables in dashboard
```

### AWS EC2

```bash
# SSH into server
ssh -i key.pem ubuntu@your-instance-ip

# Install dependencies
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
git clone your-repo
cd veloura
npm install
npm run build

# Setup PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Start with PM2
npm i -g pm2
pm2 start "npm start"
pm2 startup
pm2 save
```

### DigitalOcean App Platform

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set run command: `npm start`
4. Add environment variables
5. Deploy

### Docker Deployment

```bash
# Build image
docker build -t veloura:latest .

# Run container
docker run -p 3000:3000 --env-file .env veloura:latest
```

## 📈 Performance

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3.5s

## 🔍 SEO

- ✅ Dynamic metadata and Open Graph tags
- ✅ Structured data/Schema markup
- ✅ Sitemap generation
- ✅ Robots.txt configuration
- ✅ Canonical URLs
- ✅ Image optimization
- ✅ Mobile-first indexing

## 🧪 Testing

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage

# E2E tests
npm run test:e2e
```

## 🐛 Known Issues & Roadmap

### Roadmap
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Subscription management
- [ ] Live chat support
- [ ] AR product visualization
- [ ] SMS notifications

## 💬 Support

For support, email support@veloura.ae or visit our FAQ page.

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- TailwindCSS for utility-first CSS
- Framer Motion for smooth animations
- Vercel for deployment platform

## 📞 Contact

- **Email**: support@veloura.ae
- **Website**: https://veloura.ae
- **Twitter**: @veloura_ae
- **Instagram**: @veloura.ae

---

**Made with ❤️ in Dubai**
"# Veloura" 
