#!/bin/bash

# WhiteLab Setup Script

set -e

echo "🚀 WhiteLab Setup"
echo "================="
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm"
    exit 1
fi

echo "✓ Node.js $(node --version)"
echo "✓ npm $(npm --version)"
echo ""

# Check Docker
if command -v docker &> /dev/null; then
    echo "✓ Docker $(docker --version)"
else
    echo "⚠ Docker not found (optional, but recommended for development)"
fi

echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install
echo "✓ Root dependencies installed"

cd client
npm install
echo "✓ Frontend dependencies installed"
cd ..

cd server
npm install
echo "✓ Backend dependencies installed"
cd ..

cd shared
npm install
echo "✓ Shared dependencies installed"
cd ..

echo ""

# Setup environment files
echo "📝 Setting up environment files..."

if [ ! -f "client/.env.local" ]; then
    cp client/.env.example client/.env.local
    echo "✓ Created client/.env.local"
else
    echo "ℹ client/.env.local already exists"
fi

if [ ! -f "server/.env.local" ]; then
    cp server/.env.example server/.env.local
    echo "✓ Created server/.env.local"
else
    echo "ℹ server/.env.local already exists"
fi

if [ ! -f ".env.local" ]; then
    cp .env.example .env.local
    echo "✓ Created .env.local"
else
    echo "ℹ .env.local already exists"
fi

echo ""

# Check for Docker Compose
if command -v docker-compose &> /dev/null; then
    echo "🐳 Starting services with Docker Compose..."
    docker-compose up -d
    echo "✓ Services started"
    echo ""
    echo "Available at:"
    echo "  • Frontend:  http://localhost:5173"
    echo "  • Backend:   http://localhost:3000"
    echo "  • WebSocket: ws://localhost:3001"
else
    echo "⚠ Docker Compose not found"
    echo ""
    echo "To start services manually:"
    echo "  Terminal 1: cd client && npm run dev"
    echo "  Terminal 2: cd server && npm run dev"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit environment files (.env.local)"
echo "  2. Set up database: cd server && npx prisma migrate dev"
echo "  3. Start development: npm run dev"
echo ""
