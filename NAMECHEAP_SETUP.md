# Namecheap Shared Hosting Support - Summary

## What Was Changed

Your NFC Portfolio Platform has been configured to support Namecheap shared hosting deployment. Here's what was added/modified:

### ✅ Configuration Changes

1. **Next.js Configuration** ([next.config.js](apps/portfolio-web/next.config.js))
   - Enabled static export (`output: 'export'`)
   - Disabled image optimization (required for static export)
   - Added trailing slash for better Apache compatibility

2. **Build Scripts** ([package.json](package.json))
   - Added `build:all` - Build everything
   - Added `build:static` - Build only static files for shared hosting

### ✅ New Files Created

#### Deployment Documentation
- **[DEPLOYMENT_NAMECHEAP.md](DEPLOYMENT_NAMECHEAP.md)** - Comprehensive deployment guide
- **[DEPLOYMENT_QUICK.md](DEPLOYMENT_QUICK.md)** - Quick reference guide
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Step-by-step checklist

#### Apache Configuration
- **[apps/portfolio-web/.htaccess](apps/portfolio-web/.htaccess)** - Routing & optimization for Next.js
- **[apps/admin-panel/.htaccess](apps/admin-panel/.htaccess)** - Routing & optimization for Vue.js

#### Environment Templates
- **[apps/portfolio-web/.env.production.example](apps/portfolio-web/.env.production.example)** - Production config template
- **[apps/admin-panel/.env.production.example](apps/admin-panel/.env.production.example)** - Production config template
- **[apps/api-server/.env.production.example](apps/api-server/.env.production.example)** - Production config template

#### Build Automation
- **[build-for-namecheap.ps1](build-for-namecheap.ps1)** - Windows PowerShell build script
- **[build-for-namecheap.sh](build-for-namecheap.sh)** - Mac/Linux bash build script

#### Optional
- **[.cpanel.yml](.cpanel.yml)** - cPanel Git deployment config (advanced)

### ✅ Updated Files
- **[.gitignore](.gitignore)** - Added production env files and output directories
- **[README.md](README.md)** - Added deployment section

## Architecture for Namecheap

```
┌─────────────────────────────────────────────────┐
│           Namecheap Shared Hosting              │
│  ┌─────────────────────────────────────────┐   │
│  │  public_html/                            │   │
│  │  ├── Portfolio Web (Next.js static)      │   │
│  │  └── admin/                              │   │
│  │      └── Admin Panel (Vue.js static)     │   │
│  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
                      ↓ API calls
┌─────────────────────────────────────────────────┐
│     External Node.js Hosting Service            │
│     (Render, Railway, Heroku, etc.)             │
│  ┌─────────────────────────────────────────┐   │
│  │  API Server (Express + MongoDB)          │   │
│  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

## Quick Start Guide

### 1. Configure Environment Variables

For each app, copy the `.env.production.example` to `.env.production` and update:

**Portfolio Web:**
```bash
cd apps/portfolio-web
cp .env.production.example .env.production
# Edit .env.production - set your API URL
```

**Admin Panel:**
```bash
cd apps/admin-panel
cp .env.production.example .env.production
# Edit .env.production - set your API URL
```

### 2. Build Static Files

**On Windows:**
```powershell
.\build-for-namecheap.ps1
```

**On Mac/Linux:**
```bash
./build-for-namecheap.sh
```

**Or manually:**
```bash
npm run build:static
```

### 3. Upload to Namecheap

Upload via cPanel File Manager or FTP:
- `apps/portfolio-web/out/*` → `public_html/`
- `apps/admin-panel/dist/*` → `public_html/admin/`

### 4. Deploy API Server Separately

The API server needs Node.js hosting. Recommended free options:
- **Render.com** (750 hours/month free)
- **Railway.app** ($5 credit/month)
- **Fly.io** (free tier)

## Important Notes

### ⚠️ Shared Hosting Limitations

Namecheap shared hosting **does not support** Node.js apps running continuously. That's why:

1. **Portfolio Web & Admin Panel** are built as static files
2. **API Server** must be hosted separately on a Node.js service

This is a standard approach for deploying modern web apps to shared hosting.

### 🔐 Security

Before deploying:
- Change default admin password
- Use strong JWT secrets in API `.env`
- Enable HTTPS (SSL certificate)
- Update CORS settings with your actual domain

### 📱 NFC Cards

After deployment, program your NFC cards with:
```
https://yourdomain.com/p/{slug}
```

When tapped, the card will open the portfolio page on mobile devices.

## Support & Documentation

- **Full deployment guide:** [DEPLOYMENT_NAMECHEAP.md](DEPLOYMENT_NAMECHEAP.md)
- **Quick reference:** [DEPLOYMENT_QUICK.md](DEPLOYMENT_QUICK.md)
- **Pre-deployment checklist:** [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

## Troubleshooting

### Build fails?
- Check that `.env.production` files exist and are configured
- Run `npm install` first if dependencies missing

### Upload issues?
- Verify cPanel File Manager or FTP credentials
- Check file permissions (644 for files, 755 for directories)
- Make sure `.htaccess` files are uploaded

### Site doesn't work after upload?
- Check browser console (F12) for errors
- Verify API URL in `.env.production` is correct
- Ensure API server is running and accessible
- Check CORS settings on API server

## Next Steps

1. ✅ Read [DEPLOYMENT_NAMECHEAP.md](DEPLOYMENT_NAMECHEAP.md)
2. ✅ Configure your `.env.production` files
3. ✅ Deploy API server to Node.js hosting
4. ✅ Build static files with provided scripts
5. ✅ Upload to Namecheap
6. ✅ Test your deployment
7. ✅ Program NFC cards

---

**Your project is now ready for Namecheap shared hosting deployment!** 🚀
