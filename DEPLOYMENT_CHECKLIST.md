# Namecheap Shared Hosting - Pre-Deployment Checklist

## Before You Start

### 1. API Server Hosting Ready
- [ ] API server deployed to Node.js hosting service
- [ ] API URL obtained (e.g., `https://your-api.onrender.com`)
- [ ] API server is running and accessible
- [ ] MongoDB connection working

### 2. Namecheap Account Prepared  
- [ ] Shared hosting account active
- [ ] cPanel access credentials available
- [ ] Domain/subdomain configured and propagated
- [ ] FTP/SFTP credentials (if using FTP upload)

### 3. SSL Certificate
- [ ] SSL certificate ready (or will use AutoSSL)
- [ ] HTTPS will be enforced (optional but recommended)

## Configuration Steps

### 1. Environment Variables

#### Portfolio Web
- [ ] Created `.env.production` from `.env.production.example`
- [ ] Set `NEXT_PUBLIC_API_URL` to your API server URL
- [ ] Verified URL format: `https://your-api.com/api/v1`

#### Admin Panel
- [ ] Created `.env.production` from `.env.production.example`
- [ ] Set `VITE_API_URL` to your API server URL
- [ ] Set `VITE_PUBLIC_URL` to your domain
- [ ] Verified URL format: `https://your-api.com/api/v1`

#### API Server
- [ ] Updated `CORS_ORIGIN` with your actual domain(s)
- [ ] Changed JWT secrets to secure random strings
- [ ] Verified MongoDB connection string
- [ ] API server restarted with new settings

### 2. Build Process

- [ ] Ran `npm install` (or verified dependencies are installed)
- [ ] Ran `npm run build:static` successfully
- [ ] Verified `apps/portfolio-web/out/` directory exists
- [ ] Verified `apps/admin-panel/dist/` directory exists
- [ ] Checked that `.htaccess` files are in both directories

### 3. File Upload

#### Portfolio Web (Main Site)
- [ ] Uploaded all files from `apps/portfolio-web/out/` to `public_html/`
- [ ] Verified `.htaccess` file is present
- [ ] Verified `index.html` is present
- [ ] Checked file permissions (usually 644 for files, 755 for directories)

#### Admin Panel
- [ ] Created `public_html/admin/` directory (or configured subdomain)
- [ ] Uploaded all files from `apps/admin-panel/dist/` to admin folder
- [ ] Verified `.htaccess` file is present
- [ ] Verified `index.html` is present
- [ ] Checked file permissions

### 4. SSL & Security

- [ ] SSL certificate installed and active
- [ ] HTTPS access working for main domain
- [ ] HTTPS access working for admin (subdomain or /admin)
- [ ] Changed default admin password
- [ ] Tested admin login with new password

### 5. Testing

#### Portfolio Web
- [ ] Main page loads: `https://yourdomain.com`
- [ ] Static assets load (CSS, JS)
- [ ] No console errors in browser
- [ ] Can navigate between pages
- [ ] Portfolio page loads: `https://yourdomain.com/p/test-slug`

#### Admin Panel
- [ ] Admin page loads: `https://yourdomain.com/admin`
- [ ] Login form appears
- [ ] No console errors
- [ ] Can attempt login (even if no data yet)

#### API Connection
- [ ] Opened browser console (F12)
- [ ] Checked Network tab
- [ ] Verified API requests going to correct URL
- [ ] No CORS errors
- [ ] API responses returning successfully

#### Full Workflow Test
- [ ] Logged into admin panel
- [ ] Created/edited a portfolio
- [ ] Uploaded an image
- [ ] Published portfolio
- [ ] Viewed portfolio on public site
- [ ] Tested all contact buttons (WhatsApp, Call, Email)
- [ ] Downloaded vCard

### 6. Performance & Optimization

- [ ] Tested page load speed
- [ ] Verified compression is working (check response headers)
- [ ] Verified caching headers present
- [ ] Images loading optimally
- [ ] Considered Cloudflare CDN (optional)

## Post-Deployment

### Monitoring
- [ ] Bookmarked cPanel URL for future access
- [ ] Saved FTP credentials securely
- [ ] Documented API server URL
- [ ] Set up uptime monitoring (optional: UptimeRobot, Pingdom)

### Documentation
- [ ] Noted deployed URLs in project documentation
- [ ] Saved .env.production files securely (NOT in git)
- [ ] Documented any custom configurations
- [ ] Created update/redeployment procedure notes

### NFC Cards
- [ ] Programmed NFC cards with portfolio URLs
- [ ] Tested NFC card tap functionality
- [ ] Verified correct portfolio opens
- [ ] Prepared additional cards as needed

## Common Issues Checklist

If something doesn't work:

### Portfolio/Admin Shows Blank Page
- [ ] Checked browser console for errors
- [ ] Verified `.env.production` API URL is correct
- [ ] Ensured all files uploaded correctly
- [ ] Cleared browser cache
- [ ] Checked `.htaccess` is present

### 404 Errors on Page Navigation
- [ ] Verified `.htaccess` uploaded
- [ ] Checked mod_rewrite is enabled in cPanel
- [ ] Confirmed file permissions are correct
- [ ] Tried adding trailing slash to URLs

### API Not Connecting
- [ ] Verified API server is running
- [ ] Checked API URL in environment files
- [ ] Verified CORS settings on API server
- [ ] Checked browser console for specific error
- [ ] Tested API URL directly in browser

### Images Not Loading
- [ ] Verified API server has images
- [ ] Checked image URLs in portfolio data
- [ ] Verified CORS allows image requests
- [ ] Tested image URL directly in browser

### Admin Login Fails
- [ ] Verified API connection working
- [ ] Checked credentials are correct
- [ ] Looked for errors in browser console
- [ ] Verified API authentication endpoint working

## Rollback Plan

If deployment fails:

1. **Keep old version accessible** (backup before overwriting)
2. **Document the issue** encountered
3. **Revert to previous working version** if needed
4. **Fix issue locally** and test
5. **Redeploy** when ready

## Support Resources

- **Namecheap Docs:** https://www.namecheap.com/support/
- **cPanel Docs:** https://docs.cpanel.net/
- **Project Docs:** See DEPLOYMENT_NAMECHEAP.md
- **API Hosting Support:** Contact your API hosting provider

## Notes

_Use this space to document custom configurations or issues encountered:_

---

**Last Updated:** [Add date after deployment]
**Deployed By:** [Your name]
**Production URLs:**
- Portfolio: 
- Admin: 
- API: 
