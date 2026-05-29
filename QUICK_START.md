# ⚡ QUICK START - 10 Minutes Setup

Get Veloura running in under 10 minutes!

## Prerequisites
- Node.js v18+ installed
- Git installed
- Docker (optional, for database)

## Step-by-Step

### 1️⃣ Clone Repository (1 min)

```bash
# If starting fresh
git clone https://github.com/YOUR_USERNAME/veloura.git
cd veloura

# OR if already in directory
cd /path/to/veloura
```

### 2️⃣ Install Dependencies (3 min)

```bash
npm install
```

### 3️⃣ Setup Database (3 min)

**Option A: Docker (Easiest)**
```bash
docker-compose up -d
docker-compose logs postgres  # Wait for "database system is ready"
```

**Option B: Local PostgreSQL**
```bash
# Create database manually
createdb veloura
psql veloura < /dev/null

# Update .env.local
DATABASE_URL="postgresql://postgres:password@localhost:5432/veloura"
```

### 4️⃣ Configure Environment (1 min)

```bash
cp .env.example .env.local

# For local testing, this is enough:
# DATABASE_URL and NEXTAUTH_SECRET are pre-filled
```

On **Windows PowerShell**, generate NEXTAUTH_SECRET:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
# Copy output and paste in .env.local
```

### 5️⃣ Create Database Tables (1 min)

```bash
npm run db:push
npm run db:seed
```

### 6️⃣ Start Development Server (1 min)

```bash
npm run dev
```

**Output should show:**
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 7️⃣ Test in Browser (1 min)

Open: **http://localhost:3000**

You should see the Veloura homepage! ✨

## Login Credentials

```
Email:    admin@veloura.ae
Password: Admin@123456
```

## Test the App

- Visit `/products` - See product listing
- Visit `/auth/login` - Login page
- Visit `/dashboard` - User dashboard (after login)
- Visit `/admin` - Admin panel (after login as admin)
- Add items to cart
- Try checkout flow

## Done! 🎉

Your Veloura app is running locally!

---

## Next: Push to GitHub

```bash
# Configure Git user (one time)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Create GitHub repo at github.com/new (name: veloura)

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/veloura.git
git branch -M main
git push -u origin main
```

## Next: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Select your GitHub repo
3. Add environment variables from `.env.local`
4. Click Deploy

**Your app will be live in minutes!**

---

## Common Issues

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `PORT=3001 npm run dev` |
| DB connection error | Verify `DATABASE_URL` in `.env.local` |
| npm install fails | `npm install --legacy-peer-deps` |
| Tables not created | `npm run db:push && npm run db:seed` |

---

**Need help?** Check [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md) for detailed instructions.
