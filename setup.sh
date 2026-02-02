#!/bin/bash

# Smart Home Setup Script

echo "🏠 Smart Home IoT Platform - Setup Script"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend
echo "Installing backend dependencies..."
npm install

# Check if .env exists
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
fi

echo "✓ Backend setup complete!"
echo ""

# Frontend Setup
cd ../frontend
echo "📦 Setting up Frontend..."
echo "Installing frontend dependencies..."
npm install

echo "✓ Frontend setup complete!"
echo ""

echo "=========================================="
echo "✨ Setup Complete!"
echo ""
echo "To start the project:"
echo ""
echo "1. In one terminal, start MongoDB:"
echo "   mongod"
echo ""
echo "2. In another terminal, start the backend:"
echo "   cd backend"
echo "   node src/server.js"
echo ""
echo "3. In a third terminal, start the frontend:"
echo "   cd frontend"
echo "   npx vite"
echo ""
echo "4. Open your browser to http://localhost:5173"
echo ""
echo "For more details, see README.md"
