# Deployment Guide for Namecheap Shared Hosting

This guide explains how to deploy the NFC Portfolio Platform to Namecheap shared hosting.

## Architecture Overview

Since Namecheap shared hosting **does not support Node.js applications running continuously**, we use a hybrid approach:

1. **Portfolio Web (Next.js)** → Static export, hosted on Namecheap
2. **Admin Panel (Vue.js)** → Static build, hosted on Namecheap
3. **API Server (Node.js)** → Hosted separately (see API Hosting Options below)

## Prerequisites

- Namecheap shared hosting account with cPanel access
- Domain configured and pointing to your Namecheap hosting
- FTP/SFTP credentials or cPanel File Manager access
- Node.js hosting service for the API server (see options below)

## Part 1: API Server Deployment

The API server requires Node.js runtime and cannot run on standard shared hosting. Choose one of these options:

### Option A: Namecheap Node.js Hosting (Recommended if available)
If your Namecheap plan includes Node.js support:
1. Use cPanel's "Setup Node.js App" feature
2. Upload the `apps/api-server/dist` folder
3. Set environment variables in cPanel
4. Start the application

### Option B: External Node.js Hosting (Most Common)
Use a dedicated Node.js hosting service:

**Free Options:**
- [Render.com](https://render.com/) - 750 hours/month free
- [Railway.app](https://railway.app/) - $5 free credit/month
- [Fly.io](https://fly.io/) - Free tier available

**Paid Options:**
- Heroku ($5-$7/month)
- DigitalOcean App Platform ($5/month)
- AWS Elastic Beanstalk
- Google Cloud Run

### API Deployment Steps (for external hosting):

1. **Build the API:**
   ```bash
   cd apps/api-server
   npm install
   npm run build
   ```

2. **Deploy to your chosen service** (example for Render.com):
   - Create a new Web Service
   - Connect your Git repository
   - Build command: `cd apps/api-server && npm install && npm run build`
   - Start command: `cd apps/api-server && npm start`
   - Add environment variables from `.env.production.example`

3. **Note your API URL** (e.g., `https://your-api.onrender.com`)

## Part 2: Portfolio Web & Admin Panel Deployment

### Step 1: Configure Environment Variables

1. **Portfolio Web:**
   ```bash
   cd apps/portfolio-web
   cp .env.production.example .env.production
   ```
   Edit `.env.production`:
   ```env
   NEXT_PUBLIC_API_URL=https://your-api-url.com/api/v1
   ```

2. **Admin Panel:**
   ```bash
   cd apps/admin-panel
   cp .env.production.example .env.production
   ```
   Edit `.env.production`:
   ```env
   VITE_API_URL=https://your-api-url.com/api/v1
   VITE_PUBLIC_URL=https://yourdomain.com
   ```

### Step 2: Build Static Files

From the root directory:

```bash
# Build both static sites
npm run build:static

# Or build individually:
npm run build:admin  # Outputs to apps/admin-panel/dist
npm run build:web    # Outputs to apps/portfolio-web/out
```

### Step 3: Upload to Namecheap

You have two upload options:

#### Option A: Using cPanel File Manager (Easiest)

1. **Log in to cPanel**
2. **Open File Manager**
3. **Upload Portfolio Web:**
   - Navigate to `public_html` (for main domain) or subdomain folder
   - Upload contents of `apps/portfolio-web/out/`
   - Make sure `.htaccess` is included
   
4. **Upload Admin Panel:**
   - Create a subdomain (e.g., `admin.yourdomain.com`) in cPanel
   - Navigate to the subdomain's folder (usually `public_html/admin`)
   - Upload contents of `apps/admin-panel/dist/`
   - Make sure `.htaccess` is included

#### Option B: Using FTP/SFTP

1. **Connect via FTP client** (FileZilla, Cyberduck, etc.)
   - Host: yourdomain.com or ftp.yourdomain.com
   - Username: Your cPanel username
   - Password: Your cPanel password
   - Port: 21 (FTP) or 22 (SFTP)

2. **Upload Portfolio Web:**
   ```
   Local: apps/portfolio-web/out/*
   Remote: /public_html/
   ```

3. **Upload Admin Panel:**
   ```
   Local: apps/admin-panel/dist/*
   Remote: /public_html/admin/ (or subdomain folder)
   ```

### Step 4: Verify .htaccess Files

Make sure `.htaccess` files are uploaded and active:

1. In cPanel File Manager, check "Show Hidden Files"
2. Verify `.htaccess` exists in:
   - Portfolio Web folder
   - Admin Panel folder
3. If missing, upload the `.htaccess` files from the project

## Directory Structure on Namecheap

```
public_html/                    # Main domain
├── .htaccess                   # From portfolio-web
├── index.html
├── _next/
├── p/                          # Portfolio pages
└── favicon.ico

public_html/admin/              # Admin subdomain/subfolder
├── .htaccess                   # From admin-panel
├── index.html
├── assets/
└── favicon.ico
```

## Part 3: SSL Certificate (HTTPS)

1. **In cPanel, go to "SSL/TLS Status"**
2. **Enable AutoSSL** for your domain and subdomains
3. **Wait 5-10 minutes** for certificates to be issued
4. **Test HTTPS access**

## Part 4: Configure CORS on API Server

Update your API server's `.env` file with your actual domains:

```env
CORS_ORIGIN=https://yourdomain.com,https://admin.yourdomain.com
```

Restart your API server after updating.

## Testing Your Deployment

1. **Test Portfolio Web:**
   - Visit: `https://yourdomain.com`
   - Test a portfolio page: `https://yourdomain.com/p/test-slug`

2. **Test Admin Panel:**
   - Visit: `https://admin.yourdomain.com` (or `https://yourdomain.com/admin`)
   - Try logging in
   - Check browser console for API connection errors

3. **Test API Connection:**
   - Open browser console on admin panel
   - Check network tab for API requests
   - Verify requests go to correct API URL

## Troubleshooting

### Issue: 404 Error on Portfolio Pages
**Solution:** Make sure `.htaccess` is uploaded and mod_rewrite is enabled in cPanel.

### Issue: API Not Connecting
**Solution:** 
- Check `.env.production` files have correct API URLs
- Verify CORS settings on API server
- Check browser console for CORS errors

### Issue: Images Not Loading
**Solution:** 
- Verify API server is accessible
- Check image URLs in portfolio data
- Ensure CORS allows image requests

### Issue: Routing Not Working (404s)
**Solution:**
- Verify `.htaccess` files are uploaded
- Check cPanel → Apache Handlers that mod_rewrite is enabled
- Clear browser cache

### Issue: Blank Page After Upload
**Solution:**
- Check browser console for errors
- Verify all files uploaded correctly
- Check `.env.production` API URL is correct

## Updating Your Site

To update after making changes:

1. **Pull latest code / make changes**
2. **Rebuild:**
   ```bash
   npm run build:static
   ```
3. **Re-upload to Namecheap:**
   - Only upload changed files
   - Or delete old files and upload fresh build

## Custom Domain Setup

If using a subdomain for admin panel:

1. **In cPanel → Subdomains**
2. **Create subdomain:** `admin` → points to `public_html/admin`
3. **Enable SSL** for the subdomain
4. **Update environment variables** with subdomain URL

## Performance Tips

1. **Enable Compression:** Already configured in `.htaccess`
2. **Browser Caching:** Already configured in `.htaccess`
3. **CDN (Optional):** Use Cloudflare for free CDN
   - Update Namecheap nameservers to Cloudflare
   - Enable caching and optimization features

## Alternative: All-in-One Subdirectory Deployment

If you prefer to host everything under one domain:

```
public_html/
├── .htaccess               # Portfolio Web
├── index.html              # Portfolio Web home
├── p/                      # Portfolio pages
├── admin/
│   ├── .htaccess          # Admin Panel
│   └── index.html         # Admin Panel
```

URLs would be:
- Portfolio: `https://yourdomain.com`
- Admin: `https://yourdomain.com/admin`

## Security Recommendations

1. **Change default admin password** immediately
2. **Use strong JWT secrets** in API server `.env`
3. **Enable HTTPS** (force SSL in `.htaccess` if desired)
4. **Restrict admin panel access** (optional: add password protection via cPanel)
5. **Keep dependencies updated**

## Support

For issues specific to:
- **Namecheap hosting:** Contact Namecheap support
- **Node.js hosting:** Contact your API hosting provider
- **Application issues:** Check the main README.md

## Quick Reference Commands

```bash
# Install dependencies
npm install

# Build for production
npm run build:static

# Build API (if hosting separately)
cd apps/api-server && npm run build

# Test locally before deploying
npm run dev:web
npm run dev:admin
npm run dev:api
```

## Deployment Checklist

- [ ] API server deployed and accessible
- [ ] Environment variables configured for all apps
- [ ] Portfolio Web built and uploaded
- [ ] Admin Panel built and uploaded
- [ ] .htaccess files uploaded
- [ ] SSL certificates enabled
- [ ] CORS configured on API server
- [ ] Admin credentials changed
- [ ] Test portfolio page loads
- [ ] Test admin login works
- [ ] Test creating/editing portfolio
- [ ] Test image uploads

---

**Note:** This deployment method separates the API server from the static frontend files due to shared hosting limitations. This is a common and reliable pattern for modern web applications.
