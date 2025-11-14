# Upepo Network 🌍

**Community + Collaboration + Career Growth**

A modern, multilingual website for Upepo Network - the people layer of the Upepo Ecosystem, uniting learners, creators, professionals, mentors, cloud engineers, startups, and contributors across Africa and beyond.

## Features

- 🌐 **Multilingual Support**: English, French, and Swahili
- 🎨 **Modern Design**: Beautiful, responsive UI with Tailwind CSS
- 📱 **Mobile-First**: Optimized for all devices
- ⚡ **Fast Performance**: Built with Next.js 15
- 🎯 **Interactive Components**: 
  - Dynamic mentor directory with filtering
  - Blog with category filtering
  - Events calendar with RSVP
  - Contact form with interest selection
  - Community platform showcase

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/LizaImmax/Upepo-Network.git
cd Upepo-Network
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
Upepo-Network/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── blog/              # Blog & news
│   ├── community/         # Community platforms
│   ├── contact/           # Contact & join form
│   ├── events/            # Events & challenges
│   ├── mentors/           # Mentor directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation bar
│   └── Footer.tsx         # Footer
├── lib/                   # Utilities & helpers
│   ├── translations.ts    # i18n translations
│   └── language-context.tsx  # Language provider
└── public/                # Static assets
```

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (recommended)
- **Package Manager**: npm

## Pages

1. **Home** - Landing page with hero, stats, features, and testimonials
2. **About** - Mission, vision, core purpose, and ecosystem components
3. **Community** - Platform links, stats, channels, and guidelines
4. **Mentors** - Searchable mentor directory with filtering
5. **Blog** - News, tutorials, success stories, and events
6. **Events** - Upcoming and past events calendar
7. **Contact** - Join form with interest selection

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. The output will be in `.next/` directory
3. Deploy using your preferred hosting service

## Environment Variables

No environment variables are required for the basic setup. Add your own as needed for:
- Newsletter integration
- Contact form backend
- Analytics
- etc.

## Contributing

We welcome contributions! Please feel free to submit a Pull Request.

## License

ISC

## Contact

- Website: [upeponetwork.com](https://upeponetwork.com)
- Email: hello@upeponetwork.com
- Discord: [Join our community](#)
- LinkedIn: [Follow us](#)

---

**Built with ❤️ by the Upepo Network Community**
