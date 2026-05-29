#!/bin/bash

# Veloura Auto-Setup Script
# This script automates the entire setup process

set -e  # Exit on error

echo "🎁 Welcome to Veloura Setup!"
echo "====================================="
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js v18+from https://nodejs.org/"
    exit 1
fi
NODE_VERSION=$(node -v)
echo "✅ Node.js $NODE_VERSION"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm."
    exit 1
fi
NPM_VERSION=$(npm -v)
echo "✅ npm $NPM_VERSION"

# Check Git
if ! command -v git &> /dev/null; then
    echo "❌ Git not found. Please install Git from https://git-scm.com/"
    exit 1
fi
echo "✅ Git installed"

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "📝 Setting up environment variables..."

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "Creating .env.local..."
    cp .env.example .env.local

    # Generate NEXTAUTH_SECRET
    if command -v openssl &> /dev/null; then
        SECRET=$(openssl rand -base64 32)
    else
        # Fallback if openssl not available
        SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
    fi

    # Update NEXTAUTH_SECRET in .env.local
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        sed -i '' "s/NEXTAUTH_SECRET=.*/NEXTAUTH_SECRET=\"$SECRET\"/" .env.local
    else
        # Linux
        sed -i "s/NEXTAUTH_SECRET=.*/NEXTAUTH_SECRET=\"$SECRET\"/" .env.local
    fi

    echo "✅ Environment file created with secure NEXTAUTH_SECRET"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "🐘 Setting up database..."

# Check if Docker is available
if command -v docker &> /dev/null; then
    echo "Docker detected. Would you like to use Docker Compose? (y/n)"
    read -r USE_DOCKER

    if [[ $USE_DOCKER == "y" || $USE_DOCKER == "Y" ]]; then
        echo "Starting Docker services..."
        docker-compose up -d

        # Wait for database to be ready
        echo "Waiting for database to be ready..."
        for i in {1..30}; do
            if docker-compose exec -T postgres pg_isready -U veloura &> /dev/null; then
                echo "✅ Database is ready!"
                break
            fi
            echo "⏳ Waiting... ($i/30)"
            sleep 1
        done
    fi
else
    echo "⚠️  Docker not found. You'll need to setup PostgreSQL manually."
    echo "For macOS: brew install postgresql && brew services start postgresql"
    echo "For Linux: sudo apt install postgresql && sudo systemctl start postgresql"
    echo "For Windows: Download installer from https://www.postgresql.org/download/"
    read -p "Press Enter when PostgreSQL is running..."
fi

echo ""
echo "📊 Creating database schema..."
npm run prisma:generate

echo "Pushing schema to database..."
npm run db:push

echo ""
echo "🌱 Seeding sample data..."
npm run db:seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "====================================="
echo "🚀 Start development server:"
echo "   npm run dev"
echo ""
echo "📱 Open browser:"
echo "   http://localhost:3000"
echo ""
echo "🔐 Login credentials:"
echo "   Email:    admin@veloura.ae"
echo "   Password: Admin@123456"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Full documentation"
echo "   - QUICK_START.md - Quick start guide"
echo "   - GITHUB_DEPLOYMENT.md - GitHub & deployment guide"
echo ""
echo "Happy coding! 🎉"
