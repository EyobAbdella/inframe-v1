# Inframe - Video Production Company Website

This is a fully responsive website built from Figma designs for Inframe, a video production and creative agency.

## 🎨 Design Implementation

The website faithfully recreates the provided Figma designs with:
- Modern, premium aesthetics with vibrant orange gradients
- Dark theme navigation and footer
- Smooth animations and hover effects
- Full mobile responsiveness

## 🏗️ Tech Stack

- **Framework**: Next.js 16.1.4 with React 19
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui (button, card, accordion)
- **Icons**: Lucide React
- **TypeScript**: For type safety

## 📁 Project Structure

```
inframe/
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main homepage
├── components/
│   ├── ui/                   # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── accordion.tsx
│   └── sections/             # Page sections
│       ├── navbar.tsx
│       ├── hero-section.tsx
│       ├── stories-section.tsx
│       ├── our-work-section.tsx
│       ├── what-we-do-section.tsx
│       ├── qa-section.tsx
│       ├── clients-section.tsx
│       ├── team-section.tsx
│       ├── cta-section.tsx
│       └── contact-section.tsx
├── public/                   # Static assets (images, video)
└── lib/                      # Utility functions
```

## 🎯 Key Sections

### 1. **Navigation**
- Fixed navbar with smooth scroll navigation
- Mobile-responsive hamburger menu
- Glassmorphism effect with dark background

### 2. **Hero Section**
- Full-screen video background (`video.mp4`)
- Compelling headline and subtext
- Scroll indicator animation

### 3. **Stories Section**
- Vibrant orange gradient background
- Responsive grid layout showcasing work
- Hover effects with scale animations

### 4. **Our Work**
- Masonry-style portfolio grid
- Category labels and project titles
- Image hover effects with overlays

### 5. **What We Do**
- Service cards with icons
- 3-column responsive grid
- Lift-on-hover micro-animations

### 6. **FAQ Section**
- Accordion component for Q&A
- Smooth expand/collapse animations
- Call-to-action button

### 7. **Clients & Stats**
- Client logo grid with grayscale hover effect
- Company statistics with gradient numbers
- Responsive layout

### 8. **Team**
- Team member cards with photos and bios
- Social media links (LinkedIn, Email)
- Hover effects revealing contact options

### 9. **CTA Section**
- Bold orange gradient background
- Trust indicators
- Multiple call-to-action buttons

### 10. **Contact & Footer**
- Contact form with styled inputs
- Contact information cards
- Footer with sitemap and social links
- Dark theme with orange accents

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ 
- pnpm (package manager)

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start
```

The development server will start at [http://localhost:3000](http://localhost:3000)

## 🎨 Design Features

### Color Palette
- **Primary Orange**: `#f97316` to `#ea580c` (gradient)
- **Dark Background**: `#000000` to `#0a0a0a`
- **Light Background**: `#ffffff` to `#f9fafb`
- **Text**: Black `#000000` for headings, `#6b7280` for body

### Typography
- Modern, clean sans-serif fonts
- Clear hierarchy with bold headings
- Responsive font sizing

### Animations
- Hover scale effects on images
- Smooth color transitions
- Lift animations on cards
- Fade-in overlays
- Custom scrollbar with orange gradient

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All sections adapt gracefully to different screen sizes with:
- Stacked layouts on mobile
- Grid layouts on tablet and desktop
- Optimized image sizes
- Touch-friendly interactions

## 🔧 Customization

### Adding shadcn Components

```bash
pnpm dlx shadcn@latest add [component-name]
```

### Updating Content

1. **Images**: Replace images in `/public` directory
2. **Text**: Edit component files in `/components/sections`
3. **Colors**: Modify variables in `app/globals.css`
4. **Sections**: Add/remove section imports in `app/page.tsx`

## 📝 Notes

- Video element uses `video.mp4` from the public directory
- All images are from the provided assets in `/public`
- Form submission is client-side only (needs backend integration)
- Social media links are placeholder `#` (need real URLs)

## 🎬 Features to Add

For a production-ready site, consider adding:
- [ ] Contact form backend/API integration
- [ ] Analytics (Google Analytics, Plausible, etc.)
- [ ] SEO optimization (meta tags, JSON-LD schema)
- [ ] Image optimization (next/image already used)
- [ ] Video lazy loading for performance
- [ ] Content Management System (CMS) integration
- [ ] Multi-language support (i18n)
- [ ] Animations library (Framer Motion, GSAP)
- [ ] Performance monitoring

## 🌟 Best Practices Implemented

- ✅ Semantic HTML structure
- ✅ Accessible navigation and interactions
- ✅ Optimized images with Next.js Image component
- ✅ Responsive design with mobile-first approach
- ✅ SEO-friendly heading hierarchy
- ✅ Fast page loads with Next.js optimization
- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ Clean, maintainable code structure

## 📄 License

All rights reserved - Inframe © 2026

---

**Built with ❤️ using Next.js and Tailwind CSS**
