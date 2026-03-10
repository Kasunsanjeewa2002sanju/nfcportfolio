# NFC Portfolio Platform

A complete monorepo for NFC-enabled digital portfolio cards with admin management.

## Architecture

- **apps/api-server** - Express.js REST API with MongoDB
- **apps/admin-panel** - Vue.js admin dashboard
- **apps/portfolio-web** - Next.js public portfolio pages

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Install Dependencies

```bash
# Install all workspace dependencies
npm install

# Or install individually
cd apps/api-server && npm install
cd apps/admin-panel && npm install
cd apps/portfolio-web && npm install
```

### 2. Configure Environment

The MongoDB connection is pre-configured. Update `.env` files if needed:

- `apps/api-server/.env` - API configuration
- `apps/admin-panel/.env` - Admin panel settings
- `apps/portfolio-web/.env.local` - Next.js settings

### 3. Start Development Servers

**Terminal 1 - API Server (port 5000):**
```bash
cd apps/api-server
npm run dev
```

**Terminal 2 - Admin Panel (port 5173):**
```bash
cd apps/admin-panel
npm run dev
```

**Terminal 3 - Portfolio Web (port 3000):**
```bash
cd apps/portfolio-web
npm run dev
```

### 4. Access the Applications

- **Admin Panel**: http://localhost:5173
  - Default login: `admin@nfc.com` / `admin123`
- **Public Portfolio**: http://localhost:3000/p/{slug}
- **API Health**: http://localhost:5000/health

## Features

### Admin Panel
- JWT-based authentication
- Portfolio CRUD operations
- Publish/unpublish toggle
- Profile, contact, links, experience, skills management
- Responsive dashboard UI

### Public Portfolio
- Mobile-first design (optimized for NFC)
- Dynamic meta tags (SEO + Social)
- Contact actions (WhatsApp, Call, Email, Save vCard)
- Experience timeline
- Skills & services showcase
- Social links

### API Endpoints

**Auth:**
- `POST /api/v1/auth/login` - Admin login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout

**Admin Portfolios (Protected):**
- `GET /api/v1/admin/portfolios` - List portfolios
- `POST /api/v1/admin/portfolios` - Create portfolio
- `GET /api/v1/admin/portfolios/:id` - Get portfolio
- `PUT /api/v1/admin/portfolios/:id` - Update portfolio
- `DELETE /api/v1/admin/portfolios/:id` - Delete portfolio
- `PATCH /api/v1/admin/portfolios/:id/publish` - Toggle publish

**Public:**
- `GET /api/v1/public/portfolios/:slug` - Get portfolio by slug
- `GET /api/v1/public/portfolios/:slug/vcard` - Download vCard

## MongoDB Schema

### Portfolio
```
{
  slug: string (unique)
  published: boolean
  fullName: string
  roleTitle?: string
  company?: string
  bio?: string
  about?: string
  phone?: string
  whatsappNumber?: string
  email?: string
  location?: string
  websiteUrl?: string
  facebookUrl?: string
  instagramUrl?: string
  linkedinUrl?: string
  avatarUrl?: string
  coverUrl?: string
  gallery: [{ url, caption }]
  experience: [{ company, title, startDate, endDate, isCurrent, highlights }]
  skills: string[]
  services: [{ name, description }]
  theme: string
  viewCount: number
}
```

## NFC Card Setup

After creating a portfolio:
1. Get the portfolio slug from admin panel
2. Program your NFC card with URL: `https://yourdomain.com/p/{slug}`
3. When tapped, it opens the portfolio page

## Deployment

### Namecheap Shared Hosting

This project is configured for deployment to Namecheap shared hosting:

- **Portfolio Web & Admin Panel** → Static files on shared hosting
- **API Server** → Separate Node.js hosting (Render, Railway, etc.)

📚 **Deployment Guides:**
- [Full Deployment Guide](./DEPLOYMENT_NAMECHEAP.md) - Complete step-by-step instructions
- [Quick Reference](./DEPLOYMENT_QUICK.md) - Quick deployment checklist

**Quick Build:**
```bash
# Build static files for shared hosting
npm run build:static

# Outputs:
# - apps/portfolio-web/out/  → Upload to public_html/
# - apps/admin-panel/dist/   → Upload to public_html/admin/
```

### Other Hosting Platforms

The monorepo can be deployed to various platforms:
- **Vercel** - Ideal for Next.js (portfolio-web)
- **Netlify** - Good for static sites
- **Railway/Render** - Full-stack deployment
- **AWS/GCP/Azure** - Enterprise deployment

## License

MIT
