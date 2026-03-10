#!/usr/bin/env pwsh
# Build script for Namecheap deployment (Windows PowerShell)
# This script builds the static files for deployment

param(
    [switch]$SkipInstall,
    [switch]$Help
)

$ErrorActionPreference = "Stop"

function Show-Help {
    Write-Host @"
NFC Portfolio Platform - Build for Namecheap Deployment

USAGE:
    .\build-for-namecheap.ps1 [OPTIONS]

OPTIONS:
    -SkipInstall    Skip npm install step (faster if dependencies already installed)
    -Help           Show this help message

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

"@
    exit 0
}

if ($Help) {
    Show-Help
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " NFC Portfolio - Namecheap Build Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "[1/5] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  ✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js not found. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check for environment files
Write-Host "`n[2/5] Checking environment files..." -ForegroundColor Yellow

$envFiles = @(
    "apps\portfolio-web\.env.production",
    "apps\admin-panel\.env.production"
)

$missingEnv = @()
foreach ($file in $envFiles) {
    if (Test-Path $file) {
        Write-Host "  ✓ Found: $file" -ForegroundColor Green
    } else {
        Write-Host "  ✗ Missing: $file" -ForegroundColor Red
        $missingEnv += $file
    }
}

if ($missingEnv.Count -gt 0) {
    Write-Host "`nPlease create the following environment files:" -ForegroundColor Red
    foreach ($file in $missingEnv) {
        $example = "$file.example"
        Write-Host "  Copy $example to $file and configure it" -ForegroundColor Yellow
    }
    exit 1
}

# Install dependencies
if (-not $SkipInstall) {
    Write-Host "`n[3/5] Installing dependencies..." -ForegroundColor Yellow
    Write-Host "  This may take a few minutes..." -ForegroundColor Gray
    
    try {
        npm install
        Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
    } catch {
        Write-Host "  ✗ Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "`n[3/5] Skipping dependency installation" -ForegroundColor Yellow
}

# Build static files
Write-Host "`n[4/5] Building static files..." -ForegroundColor Yellow
Write-Host "  Building admin panel and portfolio web..." -ForegroundColor Gray

try {
    npm run build:static
    Write-Host "  ✓ Build completed successfully" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Build failed. Check errors above." -ForegroundColor Red
    exit 1
}

# Verify output directories
Write-Host "`n[5/5] Verifying build output..." -ForegroundColor Yellow

$portfolioOut = "apps\portfolio-web\out"
$adminDist = "apps\admin-panel\dist"

$outputDirs = @($portfolioOut, $adminDist)
$allGood = $true

foreach ($dir in $outputDirs) {
    if (Test-Path $dir) {
        $fileCount = (Get-ChildItem -Path $dir -Recurse -File).Count
        Write-Host "  ✓ $dir ($fileCount files)" -ForegroundColor Green
        
        # Check for .htaccess
        $htaccess = Join-Path $dir ".htaccess"
        if (Test-Path $htaccess) {
            Write-Host "    ✓ .htaccess present" -ForegroundColor Green
        } else {
            Write-Host "    ✗ .htaccess missing!" -ForegroundColor Red
            $allGood = $false
        }
    } else {
        Write-Host "  ✗ $dir not found" -ForegroundColor Red
        $allGood = $false
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan

if ($allGood) {
    Write-Host " BUILD SUCCESSFUL! " -ForegroundColor Green -BackgroundColor Black
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Yellow
    Write-Host "  1. Upload $portfolioOut\ to public_html\" -ForegroundColor White
    Write-Host "  2. Upload $adminDist\ to public_html\admin\" -ForegroundColor White
    Write-Host ""
    Write-Host "  See DEPLOYMENT_NAMECHEAP.md for detailed upload instructions" -ForegroundColor Gray
    Write-Host ""
    
    # Show file sizes
    $portfolioSize = [math]::Round(((Get-ChildItem -Path $portfolioOut -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB), 2)
    $adminSize = [math]::Round(((Get-ChildItem -Path $adminDist -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB), 2)
    
    Write-Host "Build Sizes:" -ForegroundColor Cyan
    Write-Host "  Portfolio Web: $portfolioSize MB" -ForegroundColor White
    Write-Host "  Admin Panel: $adminSize MB" -ForegroundColor White
    Write-Host "  Total: $([math]::Round($portfolioSize + $adminSize, 2)) MB" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host " BUILD FAILED " -ForegroundColor Red -BackgroundColor Black
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Please fix the errors above and try again." -ForegroundColor Red
    Write-Host ""
    exit 1
}
