# Deploying Upepo Network to Vercel

## Quick Deploy

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Upepo Network website"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

That's it! Your site will be live in minutes.

## Manual Deployment Steps

### Step 1: Prepare Your Repository

Ensure your `.gitignore` is set up correctly (already done):
```.gitignore
/node_modules
/.next
/out
.env*.local
.vercel
```

### Step 2: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Upepo Network website"

# Add remote (replace with your repository URL)
git remote add origin https://github.com/LizaImmax/Upepo-Network.git

# Push to main branch
git push -u origin main
```

### Step 3: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your `Upepo-Network` repository
5. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

6. Click "Deploy"

### Step 4: Configure Custom Domain (Optional)

1. After deployment, go to your project settings
2. Click "Domains"
3. Add your custom domain (e.g., `upeponetwork.com`)
4. Follow Vercel's DNS configuration instructions

## Environment Variables

Currently, no environment variables are required. If you add features like:
- Newsletter integration (e.g., Mailchimp, ConvertKit)
- Contact form backend
- Analytics (Google Analytics, Plausible)
- Database connection

Add them in Vercel:
1. Project Settings → Environment Variables
2. Add each variable for Production, Preview, and Development

## Build Configuration

The site is already configured for optimal production build:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

## Performance Optimizations

Already implemented:
- ✅ Server-side rendering with Next.js App Router
- ✅ Image optimization (configured for remote patterns)
- ✅ CSS optimization with Tailwind CSS
- ✅ Code splitting and lazy loading
- ✅ Responsive design for all devices

## Post-Deployment Checklist

- [ ] Test all pages (Home, About, Community, Mentors, Blog, Events, Contact)
- [ ] Test language switching (EN, FR, SW)
- [ ] Test mentor filtering
- [ ] Test blog filtering
- [ ] Test events toggle (upcoming/past)
- [ ] Test contact form
- [ ] Test on mobile devices
- [ ] Verify all animations work
- [ ] Check performance with Lighthouse
- [ ] Set up custom domain (if applicable)
- [ ] Configure analytics (if applicable)
- [ ] Set up monitoring/error tracking (e.g., Sentry)

## Continuous Deployment

Vercel automatically deploys:
- **Production**: Pushes to `main` branch
- **Preview**: Pull requests and other branches

Every push triggers a new deployment automatically!

## Monitoring

Access deployment logs and analytics:
1. Go to your project on Vercel
2. Click on "Deployments" to see all deployments
3. Click on "Analytics" for performance metrics
4. Click on "Logs" for runtime logs

## Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Pages Not Loading
- Check for JavaScript errors in browser console
- Verify API routes if using any
- Check environment variables are set correctly

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check that `globals.css` is imported in layout
- Verify PostCSS configuration

## Local Preview of Production Build

Before deploying, test production build locally:

```bash
# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to test the production build.

## Support

For deployment issues:
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Community Discord: [Join here](#)

---

**Happy Deploying! 🚀**
