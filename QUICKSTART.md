# ⚡ Quick Start Guide

## You're 3 Steps Away from Launch!

### Step 1: Test Locally (NOW) ✅
Your website is already running at: **http://localhost:3000**

Open your browser and visit the link to see your website live!

**Test these pages:**
- http://localhost:3000 (Home)
- http://localhost:3000/about
- http://localhost:3000/community
- http://localhost:3000/mentors
- http://localhost:3000/blog
- http://localhost:3000/events
- http://localhost:3000/contact

**Try these features:**
- Click the language selector (top right) - switch between EN/FR/SW
- Open the mobile menu (hamburger icon on small screens)
- Filter mentors by expertise
- Filter blog posts by category
- Toggle between upcoming/past events
- Fill out the contact form

### Step 2: Customize (5-10 minutes)

**Update Your Information:**

1. **Community Platform Links** (`app/community/page.tsx`)
   - Replace `#` with your actual Discord/Slack/WhatsApp links

2. **Contact Information** (`app/contact/page.tsx`)
   - Update email: `hello@upeponetwork.com`
   - Update phone number
   - Update social media links

3. **Footer** (`components/Footer.tsx`)
   - Update social links from `#` to real URLs

4. **Add Real Mentors** (`app/mentors/page.tsx`)
   - Replace demo mentors with real team members

5. **Add Real Events** (`app/events/page.tsx`)
   - Add your actual upcoming events

### Step 3: Deploy to Vercel (10 minutes)

```bash
# 1. Initialize Git (if not already done)
git init
git add .
git commit -m "Initial commit: Upepo Network website"

# 2. Push to GitHub
# Create a new repository on GitHub first
git remote add origin https://github.com/LizaImmax/Upepo-Network.git
git push -u origin main

# 3. Deploy on Vercel
# Go to vercel.com
# Click "New Project"
# Import your GitHub repository
# Click "Deploy"
```

**That's it! Your site will be live in 2-3 minutes! 🚀**

---

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Stop server
# Press Ctrl+C in terminal
```

## Quick Customizations

### Change Colors
Edit `tailwind.config.ts` - look for `primary`, `accent`, `success` colors

### Add Your Logo
1. Put logo in `public/` folder
2. Update `components/Navbar.tsx` - replace the 🌍 emoji

### Update Stats on Homepage
Edit `app/page.tsx` - look for `const stats = [`

### Add More Languages
See `lib/translations.ts` - add your language following the same structure

---

## Need More Help?

📖 **Full Documentation:**
- README.md - Complete overview
- CUSTOMIZATION.md - Detailed customization guide
- DEPLOYMENT.md - Deployment instructions
- FEATURES.md - Feature list
- BUILD-COMPLETE.md - What's included

---

## 🎉 You're Ready!

Your Upepo Network website is:
✅ Running locally at http://localhost:3000
✅ Fully featured with 7 pages
✅ Multilingual (EN/FR/SW)
✅ Mobile responsive
✅ Ready to deploy

**Go test it now! → http://localhost:3000**

Then customize and deploy! 🚀
