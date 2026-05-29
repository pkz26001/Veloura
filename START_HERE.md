# 🎁 START HERE - Complete Veloura Setup Guide

**Welcome!** This guide will take you through deploying Veloura on GitHub and running it fully locally and in production.

---

## 📋 Choose Your Path

### ⚡ Path 1: Fastest Setup (5 minutes)
**For: I just want to see it running**
- Follow [INSTANT_START.md](./INSTANT_START.md)
- Run one setup command
- Start developing immediately

### 🚀 Path 2: Complete Guide (30 minutes)
**For: I want to understand everything**
- Follow [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md)
- Step-by-step instructions
- Full explanations
- Troubleshooting tips

### 📚 Path 3: Deep Dive (1-2 hours)
**For: I'm deploying to production**
- Read [README.md](./README.md) - Full documentation
- Follow [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md)
- Study [DEPLOYMENT.md](./DEPLOYMENT.md) - Production deployment
- Review [STRUCTURE.md](./STRUCTURE.md) - Project architecture

---

## 🎯 Quick Summary of What You'll Do

### Phase 1: Get Code (5 min)
```bash
git clone https://github.com/YOUR_USERNAME/veloura.git
cd veloura
```

### Phase 2: Setup & Run Locally (5 min)
```bash
# Automated (recommended)
./setup.sh              # macOS/Linux
.\setup.ps1             # Windows

# Or manual
npm install
npm run db:push && npm run db:seed
npm run dev
```

### Phase 3: See It Running (1 min)
```
Visit: http://localhost:3000
Login: admin@veloura.ae / Admin@123456
```

### Phase 4: Push to GitHub (5 min)
```bash
git add .
git commit -m "initial commit"
git push origin main
```

### Phase 5: Deploy to Production (5 min)
- Go to vercel.com/new
- Select your GitHub repo
- Click Deploy!
- Visit your live app

---

## 🚀 START HERE - QUICK STEPS

### Step 1: Prerequisites (Check These)

Open your terminal and verify:

```bash
# Check Node.js (need v18+)
node --version
# Should show: v18.x.x or higher

# Check npm (need v9+)
npm --version
# Should show: 9.x.x or higher

# Check Git
git --version
# Should show: git version 2.x.x
```

**Don't have these?** Install from:
- **Node.js**: https://nodejs.org/
- **Git**: https://git-scm.com/
- **Docker** (optional): https://www.docker.com/

### Step 2: Clone Repository

```bash
# Navigate to where you want the project
cd ~/Projects  # or your preferred location

# Clone the repository
git clone https://github.com/YOUR_USERNAME/veloura.git
cd veloura

# Verify you're in the right place
ls -la  # Should show package.json, app/, prisma/, etc.
```

### Step 3: Run Automated Setup

**Choose based on your OS:**

#### macOS / Linux
```bash
chmod +x setup.sh
./setup.sh
```

#### Windows PowerShell
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup.ps1
```

#### No Script (Manual Setup)
```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Generate NEXTAUTH_SECRET (Windows: use node command)
openssl rand -base64 32
# Paste the output into .env.local for NEXTAUTH_SECRET

# Start database
docker-compose up -d

# Create database schema
npm run db:push

# Add sample data
npm run db:seed

# Start development server
npm run dev
```

### Step 4: Access Your App

1. **Open browser**: Visit `http://localhost:3000`
2. You should see the Veloura homepage with products and sections
3. Click "Login" or go to `http://localhost:3000/auth/login`
4. Login with:
   - **Email**: `admin@veloura.ae`
   - **Password**: `Admin@123456`

### Step 5: Test Features

**Try these to verify everything works:**

```
1. Homepage: http://localhost:3000
   ✓ See hero section, categories, products

2. Products: http://localhost:3000/products
   ✓ Filter, search, view product details

3. Login: http://localhost:3000/auth/login
   ✓ Login with admin credentials

4. Dashboard: http://localhost:3000/dashboard
   ✓ See orders, addresses, settings

5. Admin: http://localhost:3000/admin
   ✓ Manage products, orders, users

6. Cart: Add product to cart
   ✓ Item count shows in header
   ✓ Go to cart page
   ✓ Proceed to checkout
```

### Step 6: Stop the Development Server

```bash
# Press Ctrl+C in the terminal running npm run dev
# This stops the server
```

---

## 🐙 Push to GitHub

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name**: `veloura`
3. **Description**: `Premium eCommerce gift platform for Dubai`
4. Choose **Public** (for portfolio) or **Private** (for private work)
5. **Do NOT** initialize with README (we already have one)
6. Click **Create repository**

### Step 2: Connect Local to GitHub

```bash
# Configure Git (one time)
git config --global user.name "Your Name"
git config --global user.email "your-email@github.com"

# Add GitHub as remote
git remote add origin https://github.com/YOUR_USERNAME/veloura.git

# Rename branch to main
git branch -M main

# Verify remote is set
git remote -v
# Should show: origin  https://github.com/YOUR_USERNAME/veloura.git (fetch)
#             origin  https://github.com/YOUR_USERNAME/veloura.git (push)
```

### Step 3: Push Your Code

```bash
# Push everything to GitHub
git push -u origin main

# Verify on GitHub
# Go to: https://github.com/YOUR_USERNAME/veloura
# You should see all your files there
```

---

## 🚀 Deploy to Production (Vercel)

Vercel is the **easiest way** to deploy a Next.js app. Takes 5 minutes!

### Step 1: Create Vercel Account

1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub repos

### Step 2: Deploy Repository

1. Go to https://vercel.com/new
2. Look for your `veloura` repository
3. Click "Import"
4. Leave settings as default
5. Click "Deploy"

**Wait 3-5 minutes for deployment...**

### Step 3: Add Environment Variables

1. After deployment finishes, click "Settings"
2. Click "Environment Variables"
3. Add variables from your `.env.local`:

```env
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...
NEXTAUTH_URL=https://veloura-yourusername.vercel.app
NEXTAUTH_SECRET=your-secret-from-.env.local
```

4. Click "Save"
5. Redeploy (it will automatically rebuild)

### Step 4: Database for Production

You need a production database. Choose one:

**Option A: Vercel Postgres (Easiest)**
1. In Vercel dashboard, click "Storage"
2. Click "Create Database"
3. Select "Postgres"
4. Copy the connection string
5. Paste in Environment Variables as `DATABASE_URL`

**Option B: Neon (Free tier available)**
1. Go to https://neon.tech
2. Create account (free)
3. Create new project
4. Copy connection string
5. Paste in Vercel Environment Variables

**Option C: Supabase**
1. Go to https://supabase.com
2. Create new project
3. Get connection string
4. Paste in Vercel Environment Variables

### Step 5: Run Migrations

After setting database:

```bash
# Locally, pull Vercel environment
vercel env pull

# Run migrations on production database
npm run db:migrate

# Seed data (optional)
npm run db:seed
```

### Step 6: Visit Your Live App

Your app is now live at:
```
https://veloura-yourusername.vercel.app
```

**Celebrate!** 🎉 Your app is live on the internet!

---

## 🔄 Making Changes & Pushing Updates

### Every Time You Make Changes:

```bash
# 1. Test locally (npm run dev)

# 2. Check what changed
git status

# 3. Add your changes
git add .

# 4. Commit with message
git commit -m "feat: describe your change"

# 5. Push to GitHub
git push origin main

# 6. Vercel auto-deploys!
# Check at: vercel.com/dashboard
```

---

## 📖 Documentation Reference

| Document | Purpose | When to Read |
|----------|---------|--------------|
| [QUICK_START.md](./QUICK_START.md) | 10-minute setup | Starting fresh |
| [INSTANT_START.md](./INSTANT_START.md) | Automated setup | Want fastest setup |
| [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md) | Detailed guide | Want full explanation |
| [README.md](./README.md) | Complete docs | Need full reference |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Production deployment | Deploying beyond Vercel |
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | Local setup details | Troubleshooting setup |
| [STRUCTURE.md](./STRUCTURE.md) | Project structure | Understanding codebase |

---

## 🔧 Useful Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run type-check       # Check TypeScript errors
npm run lint             # Check code style

# Database
npm run db:push          # Sync database schema
npm run db:migrate       # Run migrations
npm run db:seed          # Add sample data
npm run db:reset         # Delete all and recreate

# Docker
docker-compose up -d     # Start Docker services
docker-compose down      # Stop Docker services
docker ps                # See running containers

# Git
git status               # See changes
git add .                # Stage all changes
git commit -m "message"  # Commit changes
git push origin main     # Push to GitHub
git pull origin main     # Pull from GitHub

# Vercel
vercel env pull          # Get environment vars
vercel --prod            # Manually deploy
```

---

## ❓ FAQ

**Q: What if I get a "Port 3000 in use" error?**
```bash
A: PORT=3001 npm run dev
   Then visit http://localhost:3001
```

**Q: The database won't connect**
```bash
A: Make sure Docker is running:
   docker ps
   or start with:
   docker-compose up -d
```

**Q: How do I change the admin password?**
```bash
A: Login as admin, go to /dashboard/profile and change password
   (framework ready - needs implementation)
```

**Q: Can I use a different database?**
```bash
A: Yes! Prisma supports PostgreSQL, MySQL, SQLite.
   Update provider in prisma/schema.prisma
```

**Q: How do I add payment processing?**
```bash
A: 1. Get API keys from Stripe/PayPal
   2. Add to .env.local
   3. Implement payment routes
   4. Update checkout component
   See DEPLOYMENT.md for more
```

**Q: How do I deploy without Vercel?**
```bash
A: See DEPLOYMENT.md for:
   - AWS EC2
   - DigitalOcean
   - Self-hosted VPS
   - Docker deployment
```

---

## 🎓 Learning Resources

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **Prisma**: https://www.prisma.io/docs
- **Tailwind**: https://tailwindcss.com/docs
- **GitHub**: https://docs.github.com
- **Vercel**: https://vercel.com/docs

---

## ✅ Checklist

Use this to track your progress:

```
□ Node.js v18+ installed
□ Git installed
□ Project cloned locally
□ Dependencies installed (npm install)
□ Environment configured (.env.local)
□ Database started (Docker or local PostgreSQL)
□ Database schema created (npm run db:push)
□ Sample data loaded (npm run db:seed)
□ Dev server running (npm run dev)
□ App loads at http://localhost:3000
□ Can login with admin@veloura.ae
□ GitHub account created
□ Repository created on GitHub
□ Code pushed to GitHub (git push)
□ Vercel account created
□ App deployed to Vercel
□ Can access live app at vercel.app URL
□ Production database configured
□ Made first code change and pushed
```

---

## 🆘 Stuck? Try This

1. **Read error message carefully** - It usually tells you what's wrong
2. **Check Prerequisites** - Do you have Node.js v18+, npm, Git, Docker?
3. **Check .env.local** - Is DATABASE_URL and NEXTAUTH_SECRET set?
4. **Restart** - Sometimes `npm run dev` and try again
5. **Check Logs** - What does the error message say?
6. **Check Documentation** - See relevant .md file above
7. **Delete and reinstall** - `rm -rf node_modules && npm install`
8. **Ask for help** - GitHub Issues or Stack Overflow

---

## 🎉 Success!

You should now have:

✅ Veloura running locally at http://localhost:3000  
✅ Code pushed to GitHub  
✅ App deployed to Vercel (live on internet)  
✅ Ability to make changes and auto-deploy  

**Next steps:**
1. Customize the branding (colors, logo)
2. Add your products
3. Configure payment (Stripe/PayPal)
4. Setup email (SendGrid/Nodemailer)
5. Monitor analytics
6. Get feedback from users
7. Keep improving!

---

## 📞 Need Help?

- **GitHub Issues**: Report bugs on your repo
- **Stack Overflow**: Tag with `next.js`, `vercel`, `prisma`
- **Vercel Support**: vercel.com/support
- **Next.js Community**: discord.gg/nextjs

---

**Happy coding!** 🚀

---

**Last Updated**: January 2024  
**Project**: Veloura - Premium Gift eCommerce Platform  
**Status**: Production Ready
