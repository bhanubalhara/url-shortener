#!/bin/bash

set -e

echo "🚀 MongoDB Installation Script"
echo "=============================="
echo ""

# Check if Homebrew is installed
if ! command -v brew &> /dev/null; then
    echo "📦 Installing Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    
    # Add Homebrew to PATH
    if [ -f /opt/homebrew/bin/brew ]; then
        eval "$(/opt/homebrew/bin/brew shellenv)"
        echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zshrc
    elif [ -f /usr/local/bin/brew ]; then
        eval "$(/usr/local/bin/brew shellenv)"
        echo 'eval "$(/usr/local/bin/brew shellenv)"' >> ~/.zshrc
    fi
else
    echo "✅ Homebrew is already installed"
    brew --version
fi

echo ""
echo "🍺 Installing MongoDB..."
brew tap mongodb/brew
brew install mongodb-community

echo ""
echo "📁 Creating data directories..."
mkdir -p ~/data/db
mkdir -p ~/data/log

echo ""
echo "🚀 Starting MongoDB service..."
brew services start mongodb-community

echo ""
echo "⏳ Waiting for MongoDB to start..."
sleep 3

echo ""
echo "✅ Checking MongoDB status..."
if brew services list | grep -q "mongodb-community.*started"; then
    echo "✅ MongoDB is running!"
    echo ""
    echo "🎉 Installation complete!"
    echo ""
    echo "You can now start the backend with:"
    echo "  cd backend"
    echo "  npm run dev"
else
    echo "⚠️  MongoDB service may not have started. Try:"
    echo "  brew services start mongodb-community"
fi

