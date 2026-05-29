# Veloura Auto-Setup Script for Windows PowerShell

Write-Host "🎁 Welcome to Veloura Setup!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

# Check prerequisites
Write-Host "📋 Checking prerequisites..." -ForegroundColor Yellow

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "❌ Node.js not found. Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "✅ npm $npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "❌ npm not found. Please install npm." -ForegroundColor Red
    exit 1
}

# Check Git
try {
    $gitVersion = git --version
    Write-Host "✅ Git installed" -ForegroundColor Green
}
catch {
    Write-Host "❌ Git not found. Please install from https://git-scm.com/" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "📝 Setting up environment variables..." -ForegroundColor Yellow

# Check if .env.local exists
if (!(Test-Path .env.local)) {
    Write-Host "Creating .env.local..." -ForegroundColor Cyan
    Copy-Item .env.example .env.local

    # Generate NEXTAUTH_SECRET
    $secret = node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

    # Update NEXTAUTH_SECRET in .env.local
    $envContent = Get-Content .env.local
    $envContent = $envContent -replace 'NEXTAUTH_SECRET=.*', "NEXTAUTH_SECRET=`"$secret`""
    Set-Content .env.local $envContent

    Write-Host "✅ Environment file created with secure NEXTAUTH_SECRET" -ForegroundColor Green
}
else {
    Write-Host "✅ .env.local already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "🐘 Setting up database..." -ForegroundColor Yellow

# Check if Docker is available
try {
    $dockerVersion = docker --version
    Write-Host "Docker detected: $dockerVersion" -ForegroundColor Cyan

    $response = Read-Host "Start Docker services? (y/n)"

    if ($response -eq "y" -or $response -eq "Y") {
        Write-Host "Starting Docker services..." -ForegroundColor Cyan
        docker-compose up -d

        # Wait for database to be ready
        Write-Host "Waiting for database to be ready..." -ForegroundColor Yellow
        $counter = 0
        while ($counter -lt 30) {
            try {
                docker-compose exec -T postgres pg_isready -U veloura 2>$null
                if ($LASTEXITCODE -eq 0) {
                    Write-Host "✅ Database is ready!" -ForegroundColor Green
                    break
                }
            }
            catch { }

            $counter++
            Write-Host "⏳ Waiting... ($counter/30)" -ForegroundColor Yellow
            Start-Sleep -Seconds 1
        }
    }
}
catch {
    Write-Host "⚠️  Docker not found. You'll need to setup PostgreSQL manually." -ForegroundColor Yellow
    Write-Host "Download from: https://www.postgresql.org/download/windows/" -ForegroundColor Cyan
    Read-Host "Press Enter when PostgreSQL is running"
}

Write-Host ""
Write-Host "📊 Creating database schema..." -ForegroundColor Yellow
npm run prisma:generate

Write-Host "Pushing schema to database..." -ForegroundColor Yellow
npm run db:push

Write-Host ""
Write-Host "🌱 Seeding sample data..." -ForegroundColor Yellow
npm run db:seed

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "🚀 Start development server:" -ForegroundColor Green
Write-Host "   npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "📱 Open browser:" -ForegroundColor Green
Write-Host "   http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "🔐 Login credentials:" -ForegroundColor Green
Write-Host "   Email:    admin@veloura.ae" -ForegroundColor Cyan
Write-Host "   Password: Admin@123456" -ForegroundColor Cyan
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Green
Write-Host "   - README.md - Full documentation" -ForegroundColor Cyan
Write-Host "   - QUICK_START.md - Quick start guide" -ForegroundColor Cyan
Write-Host "   - GITHUB_DEPLOYMENT.md - GitHub & deployment guide" -ForegroundColor Cyan
Write-Host ""
Write-Host "Happy coding! 🎉" -ForegroundColor Magenta
