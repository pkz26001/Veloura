# 📚 Complete GitHub & Full Deployment Guide for Veloura

Complete step-by-step instructions to push Veloura to GitHub and run it fully locally and in production.

## Table of Contents
1. [GitHub Setup](#github-setup)
2. [Local Development Setup](#local-development-setup)
3. [Running Locally](#running-locally)
4. [Testing](#testing)
5. [Production Deployment](#production-deployment)
6. [Troubleshooting](#troubleshooting)

---

## GitHub Setup

### Step 1: Create a GitHub Repository

#### Option A: Using GitHub Web Interface

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `veloura`
3. **Description**: `Premium eCommerce gift platform for Dubai`
4. Choose **Public** or **Private**
5. Do NOT initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

#### Option B: Using GitHub CLI

```bash
# Install GitHub CLI (if not already installed)
# macOS: brew install gh
# Windows: choco install gh
# Linux: Follow https://cli.github.com/manual/installation

# Login to GitHub
gh auth login

# Create repository
gh repo create veloura \
  --public \
  --description "Premium eCommerce gift platform for Dubai" \
  --source=. \
  --remote=origin \
  --push
```

### Step 2: Initialize Git Locally

```bash
cd C:\Users\dell\Desktop\Githubb\Veloura

# Initialize Git repository
git init

# Configure Git user (one time)
git config user.name "Your Name"
git config user.email "your-email@github.com"

# Add all files
git add .

# Create initial commit
git commit -m "feat: initial Veloura eCommerce platform

- Complete Next.js 15 application
- Database schema with Prisma ORM
- Authentication with NextAuth
- Payment integration ready (Stripe, PayPal)
- Docker containerization
- Production-ready codebase"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/veloura.git

# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Verify on GitHub

1. Go to `https://github.com/YOUR_USERNAME/veloura`
2. Verify all files are present
3. Check the commit history
4. Review file structure

---

## Local Development Setup

### System Requirements

```bash
# Check Node.js version (need v18+)
node --version
# Expected: v18.x.x or higher

# Check npm version (need v9+)
npm --version
# Expected: 9.x.x or higher

# Verify Git is installed
git --version
```

**Install if needed:**
- **Node.js**: Download from [nodejs.org](https://nodejs.org/)
- **Git**: Download from [git-scm.com](https://git-scm.com/)
- **PostgreSQL**: Download from [postgresql.org](https://www.postgresql.org/download/)

### Step 1: Clone Repository

```bash
# Clone your repository
git clone https://github.com/YOUR_USERNAME/veloura.git
cd veloura

# Verify all files are present
ls -la

# Check git remote
git remote -v
# Should show: origin https://github.com/YOUR_USERNAME/veloura.git
```

### Step 2: Install Dependencies

```bash
# Clean install of all dependencies
npm install

# Verify installation
npm list --depth=0

# This should show all major packages installed
```

### Step 3: Setup PostgreSQL Database

#### Option A: Local PostgreSQL Installation

```bash
# macOS (Homebrew)
brew install postgresql
brew services start postgresql

# Windows (using PostgreSQL installer)
# Download and install from postgresql.org

# Linux (Ubuntu/Debian)
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql

# Verify PostgreSQL is running
psql --version
```

#### Option B: Docker Compose (Recommended - Easier)

```bash
# Start all services with one command
docker-compose up -d

# Verify services are running
docker ps

# Should show:
# - veloura-postgres
# - veloura-redis
# - veloura-app (might not be running yet, that's OK)

# Check database is healthy
docker-compose ps
```

### Step 4: Configure Environment Variables

```bash
# Copy environment template
cp .env.example .env.local

# Edit the file with your settings
nano .env.local
# or
code .env.local  # if using VS Code
```

**Minimum required for local development:**

```env
# Database (if using local PostgreSQL)
DATABASE_URL="postgresql://postgres:password@localhost:5432/veloura"
DIRECT_URL="postgresql://postgres:password@localhost:5432/veloura"

# OR (if using Docker)
DATABASE_URL="postgresql://veloura:password@postgres:5432/veloura"
DIRECT_URL="postgresql://veloura:password@postgres:5432/veloura"

# Redis (if using Docker)
REDIS_URL="redis://redis:6379"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
# Windows (PowerShell): 
# $secret = [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
# Then paste the output above

# Optional (leave empty for now, add later)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
STRIPE_SECRET_KEY=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
PAYPAL_CLIENT_ID=""
PAYPAL_CLIENT_SECRET=""
```

**To generate NEXTAUTH_SECRET on Windows (PowerShell):**

```powershell
# Option 1: Using Python
python -c "import base64, os; print(base64.b64encode(os.urandom(32)).decode())"

# Option 2: Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 3: Manual (just use a random 32-character string)
NEXTAUTH_SECRET="a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
```

### Step 5: Create Database

#### Using Docker Compose:

```bash
# Database is created automatically by Docker
# Just verify it's running
docker exec veloura-postgres psql -U veloura -d veloura -c "SELECT 1"
# Response: 1 (means connection successful)
```

#### Using Local PostgreSQL:

```bash
# Login to PostgreSQL
psql -U postgres

# In psql prompt:
CREATE DATABASE veloura;
CREATE USER veloura_user WITH PASSWORD 'secure_password_here';
ALTER ROLE veloura_user WITH CREATEDB;
ALTER DATABASE veloura OWNER TO veloura_user;
\q

# Update .env.local with correct credentials
DATABASE_URL="postgresql://veloura_user:secure_password_here@localhost:5432/veloura"
DIRECT_URL="postgresql://veloura_user:secure_password_here@localhost:5432/veloura"
```

### Step 6: Setup Database Schema

```bash
# Generate Prisma Client
npm run prisma:generate

# Push schema to database
npm run db:push

# If prompted, type "y" to create tables

# Verify tables were created
npm run db:seed

# Should output:
# Starting database seed...
# Creating categories...
# Creating admin user...
# Creating demo user...
# Database seed completed successfully!
```

---

## Running Locally

### Start the Development Server

```bash
# Start Next.js development server
npm run dev

# Output should show:
# - ready - started server on 0.0.0.0:3000, url: http://localhost:3000
# - event - compiled client and server successfully
```

### Access the Application

Open your browser and visit:

```
http://localhost:3000
```

You should see the **Veloura homepage** with:
- Hero section with animation
- Category cards
- Featured products
- Testimonials section

### Test Login

1. Go to `http://localhost:3000/auth/login`
2. Use test credentials:
   - **Email**: `admin@veloura.ae`
   - **Password**: `Admin@123456`
3. Click "Sign In"
4. You should be logged in and can access the dashboard

### Test Admin Panel

1. Go to `http://localhost:3000/admin`
2. You should have access to admin features
3. Try adding a new product, editing orders, etc.

### Test Shopping Flow

1. Go to `http://localhost:3000/products`
2. Click on a product
3. Add to cart
4. Go to checkout
5. Fill in details (no actual payment needed in test)

---

## Testing the Application

### Check All Pages Load

```bash
# Test homepage
curl http://localhost:3000/
# Should return HTML

# Test API
curl http://localhost:3000/api/health
# Should return: {"status":"ok",...}

# Test products
curl http://localhost:3000/api/products
# Should return JSON array of products
```

### Test Database Connection

```bash
# Run health check
npm run db:push

# If successful, database is connected
```

### Test Authentication

```bash
# Login endpoint should work
curl -X POST http://localhost:3000/api/auth/callback/credentials \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@veloura.ae","password":"Admin@123456"}'
```

### Run Type Checking

```bash
# Check for TypeScript errors
npm run type-check

# Should complete with no errors
```

### Run Linting

```bash
# Check code style
npm run lint

# Should complete with no errors
```

---

## Make Code Changes & Push to GitHub

### After Making Changes:

```bash
# 1. Check what changed
git status

# 2. See the changes
git diff

# 3. Stage changes
git add .
# or specific files
git add app/page.tsx

# 4. Commit with descriptive message
git commit -m "feat: add new feature description

- Bullet point 1
- Bullet point 2"

# 5. Push to GitHub
git push origin main

# 6. Verify on GitHub
# Go to https://github.com/YOUR_USERNAME/veloura
# Check commits appear there
```

### Commit Message Format

```bash
# Format: type(scope): description

# Types:
# feat:  new feature
# fix:   bug fix
# docs:  documentation
# style: code style (formatting, semicolons, etc)
# refactor: code reorganization
# perf:  performance improvement
# test:  add/update tests

# Examples:
git commit -m "feat(products): add product search functionality"
git commit -m "fix(cart): resolve quantity update bug"
git commit -m "docs: update README with setup instructions"
```

---

## Production Deployment

### Option 1: Deploy to Vercel (Recommended - 5 minutes)

#### Step 1: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub

#### Step 2: Import Project

1. Go to [vercel.com/new](https://vercel.com/new)
2. Select your `veloura` repository
3. Click "Import"

#### Step 3: Configure Environment Variables

1. Scroll down to "Environment Variables"
2. Add variables from your `.env.local`:

```env
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...
NEXTAUTH_URL=https://yourdomain.vercel.app
NEXTAUTH_SECRET=your-secret
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
STRIPE_SECRET_KEY=...
# Add all others...
```

#### Step 4: Deploy

1. Click "Deploy"
2. Wait for build to complete (takes ~3-5 minutes)
3. Get deployment URL
4. Visit your live app!

#### Step 5: Connect Custom Domain

1. In Vercel dashboard, go to Settings
2. Click "Domains"
3. Enter your domain (e.g., `veloura.ae`)
4. Update domain DNS records
5. Vercel will provide DNS values

#### Step 6: Run Database Migrations

```bash
# After deployment completes
# In your local terminal:

# Get environment variables from Vercel
vercel env pull

# Run migrations on production database
npm run db:migrate
npm run db:seed  # optional: adds sample data
```

**That's it! Your app is live on Vercel** 🎉

---

### Option 2: Deploy to AWS

See [DEPLOYMENT.md](./DEPLOYMENT.md#aws-deployment) for complete AWS setup.

Quick summary:

```bash
# 1. Create EC2 instance
# 2. SSH into server
# 3. Install Node.js and PostgreSQL
# 4. Clone repository
# 5. Install dependencies
# 6. Configure environment
# 7. Build application
# 8. Start with PM2
```

---

### Option 3: Deploy with Docker

```bash
# 1. Build Docker image
docker build -t veloura:latest .

# 2. Push to Docker Hub
docker login
docker tag veloura:latest yourname/veloura:latest
docker push yourname/veloura:latest

# 3. On server, run:
docker run -p 3000:3000 --env-file .env yourname/veloura:latest

# 4. Or use Docker Compose
docker-compose up -d
```

---

## Complete Workflow Example

### Day 1: Initial Setup

```bash
# 1. Clone the Veloura repo from GitHub
git clone https://github.com/YOUR_USERNAME/veloura.git
cd veloura

# 2. Install dependencies
npm install

# 3. Setup database
docker-compose up -d
# or setup local PostgreSQL

# 4. Configure environment
cp .env.example .env.local
# Edit .env.local

# 5. Create database
npm run db:push
npm run db:seed

# 6. Start development server
npm run dev

# 7. Test in browser
# Visit http://localhost:3000
```

### Day 2: Make Changes

```bash
# 1. Make code changes
# Edit files as needed

# 2. Test locally
npm run dev
npm run type-check
npm run lint

# 3. Commit changes
git add .
git commit -m "feat: add new feature"

# 4. Push to GitHub
git push origin main

# 5. Vercel auto-deploys!
# Check deployment at vercel.com dashboard
```

### Day 3: Add Features

```bash
# 1. Create new branch for feature
git checkout -b feature/new-feature

# 2. Make changes on this branch
# Edit files

# 3. Commit on feature branch
git add .
git commit -m "feat: implement new feature"

# 4. Push feature branch
git push origin feature/new-feature

# 5. Create Pull Request on GitHub
# Go to https://github.com/YOUR_USERNAME/veloura
# Click "Create Pull Request"
# Add description and create PR

# 6. Review changes (in real project)
# Merge to main when ready

# 7. Delete feature branch
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Find what's using port 3000
netstat -ano | findstr :3000  # Windows
lsof -i :3000                  # macOS/Linux

# Kill the process
taskkill /PID <PID> /F  # Windows
kill -9 <PID>           # macOS/Linux

# Or use different port
PORT=3001 npm run dev
```

### Database Connection Error

```bash
# Check database is running
docker ps  # if using Docker

# Test connection
npm run db:push

# If error, reset database
npm run db:reset  # WARNING: deletes all data

# Then seed again
npm run db:seed
```

### Git Push Fails

```bash
# Pull latest changes first
git pull origin main

# If conflicts, resolve them manually
# Then add and commit

# Try pushing again
git push origin main

# If still fails, force push (use with caution!)
git push origin main --force
```

### npm install Fails

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules  # macOS/Linux
rmdir /s node_modules  # Windows

# Reinstall
npm install

# If still fails, try:
npm install --legacy-peer-deps
```

### Vercel Deployment Fails

```bash
# 1. Check build logs in Vercel dashboard
# 2. Verify environment variables are set
# 3. Ensure .env.local isn't committed (in .gitignore)
# 4. Check package.json build script is correct

# Rebuild manually
vercel --prod
```

---

## Environment Variables Reference

### Development
```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/veloura
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=dev-secret-key
```

### Production (Vercel)
```env
NODE_ENV=production
DATABASE_URL=postgresql://prod-user:prod-password@prod-host:5432/veloura
NEXTAUTH_URL=https://veloura.yourdomain.com
NEXTAUTH_SECRET=secure-random-32-char-key
```

---

## Key URLs After Deployment

### Local Development
- **App**: http://localhost:3000
- **API**: http://localhost:3000/api
- **Admin**: http://localhost:3000/admin
- **Database**: localhost:5432

### Vercel Production
- **App**: https://veloura-yourusername.vercel.app
- **Custom Domain**: https://veloura.ae (after DNS setup)
- **Dashboard**: https://vercel.com/dashboard

### GitHub
- **Repository**: https://github.com/YOUR_USERNAME/veloura
- **Issues**: https://github.com/YOUR_USERNAME/veloura/issues
- **Pull Requests**: https://github.com/YOUR_USERNAME/veloura/pulls

---

## Useful Git Commands

```bash
# View commit history
git log --oneline

# See branches
git branch -a

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name

# Stash changes temporarily
git stash

# View file history
git log -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Revert to specific commit
git checkout <commit-hash> -- filename
```

---

## Next Steps

1. ✅ **Push to GitHub** - Done!
2. ✅ **Setup Local Environment** - Done!
3. ✅ **Run Locally** - Done!
4. 🚀 **Deploy to Production** - Choose Vercel or AWS
5. 📊 **Setup Analytics** - Add tracking
6. 💳 **Configure Payments** - Add Stripe/PayPal
7. 📧 **Setup Email** - Configure SendGrid/Nodemailer
8. 📱 **Mobile Testing** - Test on devices
9. 🔍 **SEO Setup** - Add analytics & search console
10. 🎨 **Customize** - Add your branding

---

## Support

- **Documentation**: See README.md, SETUP_GUIDE.md, DEPLOYMENT.md
- **GitHub Issues**: Report bugs on GitHub
- **Stack Overflow**: Tag with `next.js`, `vercel`, `prisma`
- **GitHub Discussions**: Ask questions

---

**Congratulations!** 🎉 Your Veloura eCommerce platform is now live on GitHub and ready for production!
