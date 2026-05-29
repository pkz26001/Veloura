# 🚀 Veloura Setup Guide

Complete setup instructions to get Veloura running locally and deploy to production.

## Quick Start (5 minutes)

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/veloura.git
cd veloura
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

### 4. Create Database
```bash
# Option A: Local PostgreSQL
npm run db:push
npm run db:seed

# Option B: Docker Compose (automatic)
docker-compose up -d
```

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

---

## Detailed Setup

### System Requirements

- **Node.js**: v18+ (check with `node -v`)
- **npm**: v9+ (check with `npm -v`)
- **PostgreSQL**: v12+ (for local database)
- **Redis**: v6+ (optional, for caching)
- **Git**: For version control

### Step-by-Step Installation

#### 1. Fork & Clone
```bash
# Fork on GitHub, then:
git clone https://github.com/YOUR_USERNAME/veloura.git
cd veloura
git remote add upstream https://github.com/original-owner/veloura.git
```

#### 2. Install Node Dependencies
```bash
npm install
# or
npm ci  # for exact versions
```

#### 3. Setup Environment Variables

Copy the example file:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

**Required variables:**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/veloura"
DIRECT_URL="postgresql://user:password@localhost:5432/veloura"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"  # Generate this
```

**Optional (for features):**
```env
# Google OAuth (for Google login)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# Stripe (for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="..."
STRIPE_SECRET_KEY="..."

# PayPal (for payments)
PAYPAL_CLIENT_ID="..."
PAYPAL_CLIENT_SECRET="..."

# Cloudinary (for images)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

#### 4. Setup Database

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL (macOS with Homebrew)
brew install postgresql

# Start PostgreSQL
brew services start postgresql

# Create database
createdb veloura
createuser veloura_user
psql veloura -c "ALTER USER veloura_user WITH PASSWORD 'password';"

# Update .env.local
DATABASE_URL="postgresql://veloura_user:password@localhost:5432/veloura"
DIRECT_URL="postgresql://veloura_user:password@localhost:5432/veloura"

# Apply schema
npm run db:push

# Seed sample data
npm run db:seed
```

**Option B: Docker Compose** (Recommended)
```bash
# Start all services
docker-compose up -d

# Seed database
docker exec veloura-app npm run db:seed
```

**Option C: Cloud Database**

Use a managed PostgreSQL service:
- **Vercel Postgres** (easiest for Vercel)
- **Neon** (free tier available)
- **Supabase** (PostgreSQL + extras)
- **AWS RDS** (production-grade)

#### 5. Start Development Server
```bash
npm run dev
```

The app should open at `http://localhost:3000`

---

## Project Commands

### Development
```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Run production build
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript types
npm run format           # Format code with Prettier
```

### Database
```bash
npm run db:push          # Sync schema with database
npm run db:migrate       # Run pending migrations
npm run db:seed          # Seed sample data
npm run db:reset         # Drop and recreate database
npm run prisma:generate  # Generate Prisma client
```

### Docker
```bash
npm run docker:build     # Build Docker image
npm run docker:up        # Start with Docker Compose
npm run docker:down      # Stop Docker services
```

---

## Configuration

### Environment Variables by Tier

**Development (.env.local)**
```env
NODE_ENV=development
DATABASE_URL=postgresql://user:pass@localhost:5432/veloura
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=dev-secret-key-123456
```

**Production (.env.production)**
```env
NODE_ENV=production
DATABASE_URL=postgresql://prod-user:strong-pass@prod-host:5432/veloura
NEXTAUTH_URL=https://veloura.ae
NEXTAUTH_SECRET=$(openssl rand -base64 32)
STRIPE_WEBHOOK_SECRET=whsec_...
```

### First Admin User

Default admin credentials (change after first login):
- **Email**: admin@veloura.ae
- **Password**: Admin@123456

Update in `.env.local`:
```env
ADMIN_EMAIL=your-email@veloura.ae
ADMIN_PASSWORD=YourSecurePassword123!
```

---

## Testing the Setup

### 1. Check API
```bash
curl http://localhost:3000/api/health
# Response: { "status": "ok", ... }
```

### 2. Test Homepage
Visit `http://localhost:3000` in your browser

### 3. Test Products API
```bash
curl http://localhost:3000/api/products
```

### 4. Login
- Go to `http://localhost:3000/auth/login`
- Use credentials: `admin@veloura.ae` / `Admin@123456`

### 5. Create a Product
- Go to `/admin/products`
- Click "Add Product"
- Fill form and submit

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Database Connection Error
```bash
# Check PostgreSQL is running
pg_isready -h localhost -U veloura_user

# Verify connection string
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1"
```

### Prisma Client Missing
```bash
npm run prisma:generate
npm install @prisma/client
```

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port 5432 (PostgreSQL) Already in Use
```bash
# Use different port in .env
DATABASE_URL="postgresql://user:pass@localhost:5433/veloura"

# Or kill existing PostgreSQL
brew services stop postgresql
```

---

## IDE Setup

### VS Code Extensions
Install recommended extensions:
- ES7+ React/Redux/React-Native Snippets
- TypeScript Vue Plugin
- Prettier - Code formatter
- ESLint
- Tailwind CSS IntelliSense
- Thunder Client (API testing)

### VS Code Settings
```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

### Git Setup
```bash
# Configure git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Setup pre-commit hooks (optional)
npm install husky lint-staged --save-dev
npx husky install
```

---

## Next Steps After Setup

1. **Customize Branding**
   - Update colors in `tailwind.config.ts`
   - Add logo to `/public/images`
   - Update metadata in `app/layout.tsx`

2. **Setup Integrations**
   - [Stripe Dashboard](https://dashboard.stripe.com)
   - [PayPal Business](https://www.paypal.com/business)
   - [Google Cloud Console](https://console.cloud.google.com)
   - [Cloudinary](https://cloudinary.com)
   - [Vercel](https://vercel.com)

3. **Add Products**
   - Go to `/admin/products`
   - Create sample products
   - Add images via Cloudinary

4. **Test Features**
   - Add products to cart
   - Proceed to checkout
   - Test different payment methods
   - Create admin account
   - Test order management

5. **Deploy**
   - Choose hosting (Vercel recommended)
   - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Setup domain
   - Configure SSL

---

## Development Workflow

### Feature Development
```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes
# ...

# Commit
git add .
git commit -m "feat: add new feature"

# Push
git push origin feature/your-feature

# Create Pull Request on GitHub
```

### Database Changes
```bash
# Modify schema
# Edit prisma/schema.prisma

# Create migration
npx prisma migrate dev --name add_feature

# Apply changes
npm run db:push
```

### Testing Changes
```bash
# Build locally
npm run build

# Test production build
npm start

# Test with Lighthouse
npm run lighthouse
```

---

## Performance Optimization

### Image Optimization
- Use Next.js Image component
- Optimize with Cloudinary
- Serve WebP formats
- Use appropriate sizes

### Bundle Size
```bash
# Analyze bundle
npm run build -- --analyze

# Optimize imports
# Use dynamic imports for heavy components
import dynamic from 'next/dynamic'
```

### Caching
- Enable Redis in `.env`
- Use ISR (Incremental Static Regeneration)
- Cache API responses
- Use HTTP cache headers

---

## Security Checklist

- [ ] Change admin password
- [ ] Set strong `NEXTAUTH_SECRET`
- [ ] Enable HTTPS on production
- [ ] Setup rate limiting
- [ ] Enable CORS properly
- [ ] Validate all user inputs
- [ ] Sanitize database queries
- [ ] Hide sensitive environment variables
- [ ] Setup Web Application Firewall (WAF)
- [ ] Monitor security logs

---

## Support & Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [NextAuth.js](https://next-auth.js.org/)

### Community
- [Next.js Discord](https://discord.gg/nextjs)
- [Prisma Community](https://www.prisma.io/community)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)

### Issues
Found a bug? Create an issue on GitHub:
1. Check existing issues first
2. Provide detailed reproduction steps
3. Include error messages
4. Share your environment details

---

## FAQ

**Q: Can I use MySQL instead of PostgreSQL?**
A: Prisma supports MySQL. Update provider in schema.prisma and adjust connection string.

**Q: How do I deploy without Vercel?**
A: See [DEPLOYMENT.md](./DEPLOYMENT.md) for AWS, DigitalOcean, and self-hosted options.

**Q: Can I customize the UI?**
A: Yes! Edit Tailwind config and component styles. UI is fully customizable.

**Q: How do I add new payment methods?**
A: Add provider SDK, create API route, and update checkout component.

**Q: Is there a mobile app?**
A: Not yet, but the web app is fully responsive and mobile-optimized.

---

**Last Updated**: January 2024  
**Status**: Production Ready  
**License**: MIT

For more details, see [README.md](./README.md) and [STRUCTURE.md](./STRUCTURE.md)
