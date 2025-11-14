# Customization Guide

## 🎨 Changing Colors

### Tailwind Config (`tailwind.config.ts`)

The color scheme is defined in the Tailwind configuration. You can customize the primary, accent, and success colors:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',   // Lightest
        600: '#0284c7',  // Main color (used most)
        900: '#0c4a6e',  // Darkest
      },
      accent: {
        // Similar structure
      },
    },
  },
},
```

**Quick Tips:**
- Use a color generator like [https://uicolors.app](https://uicolors.app)
- Keep contrast ratios accessible (WCAG AA)
- Test in both light and dark modes

## 📝 Editing Content

### Homepage (`app/page.tsx`)

Update stats, features, opportunities, and testimonials:

```typescript
const stats = [
  { number: '10K+', label: 'Community Members' },
  // Add more stats
];

const features = [
  { icon: '👥', title: 'Community First', description: '...' },
  // Add more features
];
```

### About Page (`app/about/page.tsx`)

Edit mission, vision, pillars, components, and values in the component.

### Adding New Mentors (`app/mentors/page.tsx`)

```typescript
const mentors: Mentor[] = [
  {
    id: 1,
    name: 'Your Name',
    role: 'Your Role',
    company: 'Company',
    expertise: ['Cloud', 'DevOps'],
    country: 'Country',
    flag: '🇰🇪',
    bio: 'Your bio...',
    experience: '5+ years',
    sessions: 0,
    rating: 5.0,
    image: 'YN',
  },
  // Add more mentors
];
```

### Adding Blog Posts (`app/blog/page.tsx`)

```typescript
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Your Title',
    excerpt: 'Short description...',
    category: 'News', // or 'Tutorials', 'Success', 'Events'
    author: 'Author Name',
    date: '2025-11-14',
    readTime: 5,
    image: '📢',
    tags: ['tag1', 'tag2'],
  },
];
```

### Adding Events (`app/events/page.tsx`)

```typescript
const events: Event[] = [
  {
    id: 1,
    title: 'Event Title',
    description: 'Event description...',
    date: '2025-12-01',
    time: '14:00 - 16:00 EAT',
    type: 'Virtual', // or 'In-Person', 'Hybrid'
    category: 'Workshop', // or 'Challenge', 'Meetup', 'Webinar', 'Bootcamp'
    location: 'Online',
    attendees: 0,
    host: 'Host Name',
    image: '🎓',
    tags: ['tag1', 'tag2'],
  },
];
```

## 🌍 Adding/Editing Translations

### Translation File (`lib/translations.ts`)

Add or edit translations for English, French, and Swahili:

```typescript
export const translations = {
  en: {
    nav: {
      home: "Home",
      // Add more navigation items
    },
    // Add more sections
  },
  fr: {
    // French translations
  },
  sw: {
    // Swahili translations
  },
};
```

### Adding a New Language

1. Add language code to translations:
```typescript
export const translations = {
  en: { /* ... */ },
  fr: { /* ... */ },
  sw: { /* ... */ },
  es: { /* Spanish translations */ }, // NEW
};
```

2. Update Navbar language selector (`components/Navbar.tsx`):
```typescript
const languages = [
  { code: 'en' as Locale, name: 'English', flag: '🇬🇧' },
  { code: 'fr' as Locale, name: 'Français', flag: '🇫🇷' },
  { code: 'sw' as Locale, name: 'Kiswahili', flag: '🇰🇪' },
  { code: 'es' as Locale, name: 'Español', flag: '🇪🇸' }, // NEW
];
```

## 🔗 Updating Community Platform Links

### Community Page (`app/community/page.tsx`)

Update the `link` property for each platform:

```typescript
const platforms = [
  {
    id: 'discord',
    name: 'Discord',
    link: 'https://discord.gg/your-invite-link', // UPDATE THIS
    // ...
  },
];
```

### Footer (`components/Footer.tsx`)

Update social links:

```typescript
const socialLinks = [
  { name: 'Discord', icon: '💬', href: 'YOUR_DISCORD_LINK' },
  { name: 'LinkedIn', icon: '💼', href: 'YOUR_LINKEDIN_LINK' },
  // ...
];
```

## 📧 Setting Up Contact Form Backend

The contact form (`app/contact/page.tsx`) currently simulates submission. To connect a real backend:

### Option 1: Email Service (Formspree, EmailJS)

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    
    if (response.ok) {
      setSubmitSuccess(true);
    }
  } catch (error) {
    console.error('Error:', error);
  }
  
  setIsSubmitting(false);
};
```

### Option 2: API Route

Create `app/api/contact/route.ts`:

```typescript
export async function POST(request: Request) {
  const data = await request.json();
  
  // Send email using Nodemailer, SendGrid, etc.
  // Save to database
  
  return Response.json({ success: true });
}
```

## 🖼️ Adding Images

### For Remote Images

1. Add domain to `next.config.ts`:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'your-image-host.com',
    },
  ],
},
```

2. Use Next.js Image component:
```tsx
import Image from 'next/image';

<Image
  src="https://your-image-host.com/image.jpg"
  alt="Description"
  width={600}
  height={400}
/>
```

### For Local Images

1. Place images in `public/` folder
2. Reference with `/`:
```tsx
<Image src="/logo.png" alt="Logo" width={200} height={200} />
```

## 🎯 Customizing Animations

Edit `app/globals.css`:

```css
@keyframes your-animation {
  0% { /* start state */ }
  100% { /* end state */ }
}

/* Use in Tailwind config */
```

Then add to `tailwind.config.ts`:

```typescript
animation: {
  'your-animation': 'your-animation 1s ease-in-out',
},
```

## 📱 Adding New Pages

1. Create folder in `app/`:
```bash
app/new-page/page.tsx
```

2. Add to navigation in `components/Navbar.tsx`

3. Add translations in `lib/translations.ts`

## 🔧 Advanced Customization

### Adding a CMS (Contentful, Sanity)

For dynamic content management, integrate a headless CMS:

1. Install CMS client
2. Create API routes to fetch content
3. Replace static data with API calls

### Adding Authentication

Use Next-Auth or Clerk for user authentication:

```bash
npm install next-auth
```

### Adding Database

Use Prisma with PostgreSQL, MySQL, or MongoDB:

```bash
npm install prisma @prisma/client
npx prisma init
```

## 📊 Analytics Integration

### Google Analytics

1. Create GA4 property
2. Add to `app/layout.tsx`:

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
  strategy="afterInteractive"
/>
```

### Plausible (Privacy-friendly)

```tsx
<Script
  defer
  data-domain="yourdomain.com"
  src="https://plausible.io/js/script.js"
/>
```

## 🐛 Debugging Tips

- Use browser DevTools console
- Check Next.js terminal output
- Use React DevTools extension
- Add console.logs strategically
- Check Network tab for API calls

## 💡 Best Practices

1. **Always test locally before deploying**
2. **Keep dependencies updated**
3. **Use semantic commit messages**
4. **Test on multiple devices/browsers**
5. **Optimize images before uploading**
6. **Keep accessibility in mind**
7. **Document your changes**

---

Need help? Check the README.md or reach out to the community!
