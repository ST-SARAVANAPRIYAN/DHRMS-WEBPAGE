#!/bin/bash

# DHRMS Documentation Website Deployment Script
echo "🚀 Building DHRMS Documentation Website..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "📁 Built files are in the 'build' directory"
    echo "🌐 You can deploy the 'build' folder to any static hosting service"
    echo ""
    echo "Popular deployment options:"
    echo "  • Netlify: Drag and drop the 'build' folder"
    echo "  • Vercel: Connect your GitHub repository" 
    echo "  • GitHub Pages: Use 'npm run deploy' after setting up gh-pages"
    echo "  • Firebase Hosting: Use 'firebase deploy' after setup"
else
    echo "❌ Build failed! Please check the errors above."
    exit 1
fi
