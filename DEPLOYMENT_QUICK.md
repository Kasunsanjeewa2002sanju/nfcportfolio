# Quick Deployment Guide for Namecheap

## Prerequisites
- API server hosted separately (Render, Railway, etc.)
- Namecheap cPanel access
- Domain/subdomain configured

## Quick Steps

### 1. Get API URL
Deploy API server first and note the URL (e.g., `https://your-api.onrender.com`)

### 2. Configure Environment

**Portfolio Web:**
```bash
cd apps/portfolio-web
cp .env.production.example .env.production
# Edit .env.production - set NEXT_PUBLIC_API_URL
```

**Admin Panel:**
```bash
cd apps/admin-panel
cp .env.production.example .env.production
# Edit .env.production - set VITE_API_URL
```

### 3. Build Static Files

```bash
# From project root
npm run build:static
```

This creates:
- `apps/portfolio-web/out/` - Upload to `public_html/`
- `apps/admin-panel/dist/` - Upload to `public_html/admin/`

### 4. Upload to Namecheap

**Via cPanel File Manager:**
1. Open File Manager in cPanel
2. Upload `apps/portfolio-web/out/*` to `public_html/`
3. Create folder `public_html/admin/`
4. Upload `apps/admin-panel/dist/*` to `public_html/admin/`
5. Verify `.htaccess` files are present in both folders

### 5. Enable SSL
1. cPanel → SSL/TLS Status
2. Enable AutoSSL for your domains

### 6. Test
- Portfolio: `https://yourdomain.com`
- Admin: `https://yourdomain.com/admin` or `https://admin.yourdomain.com`

## File Structure on Server

```
public_html/
├── .htaccess          ← From portfolio-web
├── index.html
├── _next/
├── p/
└── admin/
    ├── .htaccess      ← From admin-panel
    ├── index.html
    └── assets/
```

## API Hosting Options

**Free:**
- Render.com (750hrs/mo free)
- Railway.app ($5 credit/mo)
- Fly.io

**Paid:**
- Heroku ($5-7/mo)
- DigitalOcean ($5/mo)

## Troubleshooting

**404 on routes:** Check `.htaccess` files are uploaded

**API not connecting:** 
- Verify API URL in `.env.production`
- Check CORS settings on API server
- Open browser console for error details

**Blank page:** 
- Check browser console
- Verify API URL is correct

## Update Process

```bash
# 1. Make changes
# 2. Rebuild
npm run build:static

# 3. Re-upload to cPanel
# Upload apps/portfolio-web/out/* to public_html/
# Upload apps/admin-panel/dist/* to public_html/admin/
```

## Full Documentation

See [DEPLOYMENT_NAMECHEAP.md](./DEPLOYMENT_NAMECHEAP.md) for complete guide.
