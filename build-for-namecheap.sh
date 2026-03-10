#!/bin/bash
# Build script for Namecheap deployment (Mac/Linux)
# This script builds the static files for deployment

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Parse arguments
SKIP_INSTALL=false
SHOW_HELP=false

while [[ $# -gt 0 ]]; do
    case $1 in
        --skip-install)
            SKIP_INSTALL=true
            shift
            ;;
        --help|-h)
            SHOW_HELP=true
            shift
            ;;
        *)
            echo -e "${RED}Unknown option: $1${NC}"
            exit 1
            ;;
    esac
done

if [ "$SHOW_HELP" = true ]; then
    cat << EOF
NFC Portfolio Platform - Build for Namecheap Deployment

USAGE:
    ./build-for-namecheap.sh [OPTIONS]

OPTIONS:
    --skip-install    Skip npm install step (faster if dependencies already installed)
    --help, -h        Show this help message

DESCRIPTION:
    This script builds static files for deployment to Namecheap shared hosting.
    
    Output directories:
    - apps/portfolio-web/out/  -> Upload to public_html/
    - apps/admin-panel/dist/   -> Upload to public_html/admin/

PREREQUISITES:
    1. Node.js installed
    2. Environment variables configured:
       - apps/portfolio-web/.env.production
       - apps/admin-panel/.env.production

AFTER RUNNING:
    Upload the built files to Namecheap via cPanel File Manager or FTP.
    See DEPLOYMENT_NAMECHEAP.md for detailed instructions.

EOF
    exit 0
fi

echo -e "${CYAN}========================================${NC}"
echo -e "${CYAN} NFC Portfolio - Namecheap Build Script${NC}"
echo -e "${CYAN}========================================${NC}"
echo ""

# Check if Node.js is installed
echo -e "${YELLOW}[1/5] Checking Node.js...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}  ✓ Node.js found: $NODE_VERSION${NC}"
else
    echo -e "${RED}  ✗ Node.js not found. Please install Node.js 18+ first.${NC}"
    exit 1
fi

# Check for environment files
echo -e "\n${YELLOW}[2/5] Checking environment files...${NC}"

ENV_FILES=(
    "apps/portfolio-web/.env.production"
    "apps/admin-panel/.env.production"
)

MISSING_ENV=()
for file in "${ENV_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}  ✓ Found: $file${NC}"
    else
        echo -e "${RED}  ✗ Missing: $file${NC}"
        MISSING_ENV+=("$file")
    fi
done

if [ ${#MISSING_ENV[@]} -gt 0 ]; then
    echo -e "\n${RED}Please create the following environment files:${NC}"
    for file in "${MISSING_ENV[@]}"; do
        echo -e "${YELLOW}  Copy $file.example to $file and configure it${NC}"
    done
    exit 1
fi

# Install dependencies
if [ "$SKIP_INSTALL" = false ]; then
    echo -e "\n${YELLOW}[3/5] Installing dependencies...${NC}"
    echo -e "  ${NC}This may take a few minutes...${NC}"
    
    if npm install; then
        echo -e "${GREEN}  ✓ Dependencies installed${NC}"
    else
        echo -e "${RED}  ✗ Failed to install dependencies${NC}"
        exit 1
    fi
else
    echo -e "\n${YELLOW}[3/5] Skipping dependency installation${NC}"
fi

# Build static files
echo -e "\n${YELLOW}[4/5] Building static files...${NC}"
echo -e "  ${NC}Building admin panel and portfolio web...${NC}"

if npm run build:static; then
    echo -e "${GREEN}  ✓ Build completed successfully${NC}"
else
    echo -e "${RED}  ✗ Build failed. Check errors above.${NC}"
    exit 1
fi

# Verify output directories
echo -e "\n${YELLOW}[5/5] Verifying build output...${NC}"

PORTFOLIO_OUT="apps/portfolio-web/out"
ADMIN_DIST="apps/admin-panel/dist"
ALL_GOOD=true

for dir in "$PORTFOLIO_OUT" "$ADMIN_DIST"; do
    if [ -d "$dir" ]; then
        FILE_COUNT=$(find "$dir" -type f | wc -l | tr -d ' ')
        echo -e "${GREEN}  ✓ $dir ($FILE_COUNT files)${NC}"
        
        # Check for .htaccess
        if [ -f "$dir/.htaccess" ]; then
            echo -e "${GREEN}    ✓ .htaccess present${NC}"
        else
            echo -e "${RED}    ✗ .htaccess missing!${NC}"
            ALL_GOOD=false
        fi
    else
        echo -e "${RED}  ✗ $dir not found${NC}"
        ALL_GOOD=false
    fi
done

echo ""
echo -e "${CYAN}========================================${NC}"

if [ "$ALL_GOOD" = true ]; then
    echo -e "${GREEN} BUILD SUCCESSFUL! ${NC}"
    echo -e "${CYAN}========================================${NC}"
    echo ""
    echo -e "${YELLOW}Next Steps:${NC}"
    echo -e "  1. Upload $PORTFOLIO_OUT/ to public_html/"
    echo -e "  2. Upload $ADMIN_DIST/ to public_html/admin/"
    echo ""
    echo -e "  See ${NC}DEPLOYMENT_NAMECHEAP.md${NC} for detailed upload instructions"
    echo ""
    
    # Show file sizes
    PORTFOLIO_SIZE=$(du -sh "$PORTFOLIO_OUT" | cut -f1)
    ADMIN_SIZE=$(du -sh "$ADMIN_DIST" | cut -f1)
    
    echo -e "${CYAN}Build Sizes:${NC}"
    echo -e "  Portfolio Web: $PORTFOLIO_SIZE"
    echo -e "  Admin Panel: $ADMIN_SIZE"
    echo ""
else
    echo -e "${RED} BUILD FAILED ${NC}"
    echo -e "${CYAN}========================================${NC}"
    echo ""
    echo -e "${RED}Please fix the errors above and try again.${NC}"
    echo ""
    exit 1
fi
