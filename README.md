# Ahmad Haris - Professional Portfolio

A modern, interactive personal portfolio website built with cutting-edge web technologies.

## ✨ Features

- **Modern Design**: Dark theme with cyan and orange accents for a professional yet approachable look
- **Smooth Animations**: Framer Motion animations for engaging interactions
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Fast Performance**: Built with Next.js 16 for optimal speed and SEO
- **Interactive Components**: Scroll animations, hover effects, and smooth transitions
- **Dark Mode**: Native dark theme optimized for developer portfolios

## 🎯 Sections

- **Hero**: Eye-catching introduction with call-to-action buttons
- **About**: Professional summary, education, and career objectives
- **Skills**: Categorized skills with animated progress bars
- **Projects**: Featured projects with descriptions, tech stacks, and links
- **Timeline**: Education and experience timeline
- **Contact**: Contact form and social media links
- **Footer**: Navigation and quick access to resources

## 🛠 Tech Stack

- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Observation**: React Intersection Observer (for scroll animations)
- **TypeScript**: Type-safe development

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and pnpm

### Installation

1. Clone the repository or download the project
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── navbar.tsx          # Navigation bar
│   ├── hero.tsx            # Hero section
│   ├── about.tsx           # About section
│   ├── skills.tsx          # Skills section
│   ├── projects.tsx        # Projects section
│   ├── timeline.tsx        # Timeline section
│   ├── contact.tsx         # Contact section
│   └── footer.tsx          # Footer
└── package.json            # Dependencies
```

## 🎨 Customization

### Update Personal Information

Edit the content in each component to reflect your own information:
- **Hero**: Update name, title, and description in `components/hero.tsx`
- **About**: Update bio and info boxes in `components/about.tsx`
- **Skills**: Modify skill categories and levels in `components/skills.tsx`
- **Projects**: Add or remove projects in `components/projects.tsx`
- **Contact**: Update contact information in `components/contact.tsx`

### Customize Colors

Modify the design tokens in `app/globals.css` under the `:root` selector:

```css
--primary: oklch(0.7 0.2 199);      /* Cyan accent */
--secondary: oklch(0.6 0.18 45);    /* Orange accent */
--background: oklch(0.11 0.02 240); /* Dark background */
```

### Update Typography

The portfolio uses Geist font family. You can change it in `app/layout.tsx` and `tailwind.config.ts`

## 📱 Responsive Breakpoints

- Mobile: 320px and up
- Tablet: 768px and up (md:)
- Desktop: 1024px and up (lg:)

## ⚡ Performance Optimization

- Next.js Image Optimization (ready to use)
- CSS-in-JS code splitting
- Lazy loading with Intersection Observer
- Optimized animations with GPU acceleration

## 🔗 Deployment

This portfolio is ready to deploy on:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any Node.js hosting

### Deploy to Vercel

```bash
vercel deploy
```

## 📄 Resume Integration

Download link in the hero section points to your resume PDF. Update the link in:
- `components/hero.tsx`
- `components/timeline.tsx`

## 📧 Contact

Configure contact form handling in `components/contact.tsx` to:
- Send emails via EmailJS, Nodemailer, or your preferred service
- Add spam protection with reCAPTCHA
- Log form submissions to your database

## 🔐 Best Practices

✅ Accessibility (WCAG compliant)
✅ SEO optimized metadata
✅ Mobile-first responsive design
✅ Performance-optimized animations
✅ Type-safe TypeScript
✅ Clean, maintainable code

## 📝 License

Feel free to use this portfolio template for your own portfolio.

---

Built with ❤️ using Next.js, React, Tailwind CSS, and Framer Motion
