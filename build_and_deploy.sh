#!/bin/bash

# Build and Deploy React to Django Static Files
# Usage: ./build_and_deploy.sh [django_static_path]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}React to Django Build & Deploy Script${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Default Django static path (can be overridden)
DJANGO_STATIC_PATH="${1:-../static/react}"

echo -e "${YELLOW}Configuration:${NC}"
echo "  React Source: $SCRIPT_DIR"
echo "  Django Static Target: $DJANGO_STATIC_PATH"
echo ""

# Step 1: Clean previous build
echo -e "${YELLOW}Step 1: Cleaning previous build...${NC}"
if [ -d "$SCRIPT_DIR/dist" ]; then
    rm -rf "$SCRIPT_DIR/dist"
    echo "  ✓ Cleaned dist/ directory"
else
    echo "  ✓ No previous build found"
fi

# Step 2: Build React app
echo ""
echo -e "${YELLOW}Step 2: Building React app...${NC}"
cd "$SCRIPT_DIR"

if ! command -v pnpm &> /dev/null; then
    echo -e "${RED}Error: pnpm not found. Please install pnpm first.${NC}"
    echo "  npm install -g pnpm"
    exit 1
fi

pnpm build

if [ $? -ne 0 ]; then
    echo -e "${RED}Error: Build failed!${NC}"
    exit 1
fi
echo -e "${GREEN}  ✓ Build successful${NC}"

# Step 3: Verify build output
echo ""
echo -e "${YELLOW}Step 3: Verifying build output...${NC}"
if [ ! -f "$SCRIPT_DIR/dist/manifest.json" ]; then
    echo -e "${RED}Error: manifest.json not found in dist/!${NC}"
    exit 1
fi
echo "  ✓ manifest.json found"

if [ ! -d "$SCRIPT_DIR/dist/assets" ]; then
    echo -e "${RED}Error: assets/ directory not found in dist/!${NC}"
    exit 1
fi
echo "  ✓ assets/ directory found"

# Count files
ASSET_COUNT=$(find "$SCRIPT_DIR/dist/assets" -type f | wc -l)
echo "  ✓ Found $ASSET_COUNT asset files"

# Step 4: Deploy to Django static directory
echo ""
echo -e "${YELLOW}Step 4: Deploying to Django static directory...${NC}"

# Create target directory if it doesn't exist
mkdir -p "$DJANGO_STATIC_PATH"

# Remove old files
if [ -d "$DJANGO_STATIC_PATH/assets" ]; then
    rm -rf "$DJANGO_STATIC_PATH/assets"
    echo "  ✓ Cleaned old assets"
fi

# Copy new files
cp -r "$SCRIPT_DIR/dist/"* "$DJANGO_STATIC_PATH/"
echo "  ✓ Copied build files to Django static directory"

# Step 5: Copy images/favicon
echo ""
echo -e "${YELLOW}Step 5: Copying images and favicon...${NC}"
if [ -d "$SCRIPT_DIR/public/images" ]; then
    mkdir -p "$DJANGO_STATIC_PATH/images"
    cp -r "$SCRIPT_DIR/public/images/"* "$DJANGO_STATIC_PATH/images/"
    echo "  ✓ Copied images"
else
    echo "  ⚠ No public/images directory found (skipping)"
fi

# Step 6: Display deployment info
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}Deployment Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo "Summary:"
echo "  Build output: $SCRIPT_DIR/dist"
echo "  Deployed to: $DJANGO_STATIC_PATH"
echo "  Asset files: $ASSET_COUNT"
echo ""
echo "Next steps:"
echo "  1. Run: python manage.py collectstatic"
echo "  2. Restart Django server"
echo "  3. Clear browser cache or do hard refresh"
echo ""
echo -e "${YELLOW}Important:${NC} Make sure to update your Django view to load the manifest.json"
echo "See DJANGO_INTEGRATION.md for details."
echo ""
