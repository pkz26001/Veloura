# ⚡ INSTANT START - Automated Setup

Run ONE command to setup everything automatically!

## Option 1: Using Setup Script (Recommended)

### macOS / Linux

```bash
# Navigate to project directory
cd /path/to/veloura

# Make script executable
chmod +x setup.sh

# Run setup
./setup.sh
```

### Windows (PowerShell)

```powershell
# Navigate to project directory
cd C:\Users\YourName\Desktop\Githubb\Veloura

# Run setup script
.\setup.ps1

# If you get permission error, run this first:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## What the Script Does

1. ✅ Checks Node.js, npm, and Git are installed
2. ✅ Installs all dependencies (npm install)
3. ✅ Creates `.env.local` with secure NEXTAUTH_SECRET
4. ✅ Starts Docker database (optional)
5. ✅ Creates database schema
6. ✅ Seeds sample data
7. ✅ Displays next steps

## Option 2: Manual Commands

If the script doesn't work, run these commands manually:

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env.local

# 3. Generate NEXTAUTH_SECRET (paste in .env.local)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# 4. Start database
docker-compose up -d

# 5. Create tables
npm run db:push

# 6. Seed data
npm run db:seed

# 7. Start server
npm run dev
```

## After Setup - Next Steps

### 1. Open in Browser
```
http://localhost:3000
```

### 2. Login
- Email: `admin@veloura.ae`
- Password: `Admin@123456`

### 3. Test Features
- Browse products at `/products`
- Add to cart
- Try checkout (no payment needed in test)
- View admin at `/admin` (after login)

### 4. Make Code Changes
```bash
# Edit files as needed
# Changes auto-reload!
```

### 5. Push to GitHub

```bash
# Configure Git (one time)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Create repo on github.com/new

# Push code
git remote add origin https://github.com/YOUR_USERNAME/veloura.git
git branch -M main
git push -u origin main
```

### 6. Deploy to Production

```bash
# Option A: Vercel (easiest)
# 1. Go to vercel.com/new
# 2. Select your GitHub repo
# 3. Add environment variables
# 4. Deploy!

# Option B: Docker
docker build -t veloura .
docker run -p 3000:3000 --env-file .env veloura

# Option C: AWS, DigitalOcean, etc.
# See DEPLOYMENT.md
```

## Troubleshooting

### Script won't run (Windows)

```powershell
# Allow scripts to run
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Then run again
.\setup.ps1
```

### Port 3000 in use

```bash
# Use different port
PORT=3001 npm run dev

# Access at http://localhost:3001
```

### Docker won't start

```bash
# Check Docker is running
docker ps

# If command not found, install Docker from docker.com
# macOS: brew install docker
# Windows: Download Docker Desktop
```

### Database error

```bash
# Reset database
npm run db:reset

# Seed again
npm run db:seed

# Or manually:
docker-compose down -v  # Delete volume
docker-compose up -d    # Start fresh
npm run db:push
npm run db:seed
```

## Quick Reference

| Task | Command |
|------|---------|
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Check TypeScript | `npm run type-check` |
| Format code | `npm run format` |
| Reset database | `npm run db:reset` |
| Seed sample data | `npm run db:seed` |
| Start Docker | `docker-compose up -d` |
| Stop Docker | `docker-compose down` |

## Environment Variables

Key variables in `.env.local`:

```env
DATABASE_URL        # PostgreSQL connection
NEXTAUTH_SECRET     # Authentication secret
NEXTAUTH_URL        # Your app URL

# Optional (add later):
GOOGLE_CLIENT_ID    # Google OAuth
STRIPE_SECRET_KEY   # Stripe payments
PAYPAL_CLIENT_ID    # PayPal payments
```

## Useful URLs

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Main app |
| http://localhost:3000/products | Products page |
| http://localhost:3000/auth/login | Login |
| http://localhost:3000/dashboard | User dashboard |
| http://localhost:3000/admin | Admin panel |
| http://localhost:5432 | Database (if local PostgreSQL) |

## Getting Help

1. **Check QUICK_START.md** - Quick reference
2. **Check GITHUB_DEPLOYMENT.md** - Detailed setup
3. **Check README.md** - Full documentation
4. **Check STRUCTURE.md** - Project structure
5. **Check error messages** - They usually tell you what's wrong

## Success! 🎉

Your Veloura app is running!

Next:
- ✅ Edit code in `app/` directory
- ✅ Changes auto-reload
- ✅ Test in browser
- ✅ Push to GitHub
- ✅ Deploy to Vercel

**Happy coding!** 🚀
