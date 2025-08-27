# AJC Bespoke Carpentry Website

A modern, responsive website for AJC Bespoke Carpentry built with Next.js 14, Tailwind CSS, and Sanity CMS.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, and Tailwind CSS
- **Headless CMS**: Sanity CMS for easy content management
- **Responsive Design**: Mobile-first design with beautiful animations
- **SEO Optimized**: Meta tags, Open Graph, structured data, and sitemap
- **Contact Forms**: Integrated with Resend for reliable email delivery
- **Performance**: Optimized images, lazy loading, and modern web standards
- **Accessibility**: WCAG compliant with semantic HTML and ARIA labels
- **Dark Mode**: Light/dark theme toggle with system preference detection

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **CMS**: Sanity CMS
- **Email**: Resend
- **Deployment**: Vercel (recommended)
- **Database**: Optional Supabase integration

## 📁 Project Structure

```
ajc-bespoke-carpentry/
├── app/                          # Next.js 14 App Router
│   ├── api/                     # API routes
│   │   └── contact/            # Contact form API
│   ├── about/                   # About page
│   ├── services/                # Services page
│   ├── gallery/                 # Gallery page
│   ├── contact/                 # Contact page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
├── components/                   # React components
│   ├── sections/                # Page sections
│   ├── navbar.tsx               # Navigation
│   ├── footer.tsx               # Footer
│   ├── theme-provider.tsx       # Theme context
│   └── theme-toggle.tsx         # Theme toggle
├── lib/                         # Utility functions
│   └── sanity.ts                # Sanity client & queries
├── schemas/                     # Sanity CMS schemas
├── public/                      # Static assets
├── sanity.config.ts             # Sanity configuration
└── package.json                 # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Sanity account
- Resend account (for email functionality)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ajc-bespoke-carpentry
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Copy the example environment file and configure your variables:

```bash
cp env.example .env.local
```

Update `.env.local` with your actual values:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-sanity-project-id
NEXT_PUBLIC_SANITY_DATASET=production
RESEND_API_KEY=your-resend-api-key
```

### 4. Sanity CMS Setup

1. Create a new Sanity project at [sanity.io](https://sanity.io)
2. Update `sanity.config.ts` with your project ID
3. Install Sanity CLI globally: `npm install -g @sanity/cli`
4. Initialize Sanity: `sanity init`
5. Start Sanity Studio: `npm run sanity`

### 5. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📝 Content Management

### Sanity Studio

Access your CMS at `http://localhost:3000/studio` during development.

### Content Types

- **Homepage**: Hero section, features, services overview, testimonials
- **Services**: Detailed service information with pricing and features
- **Projects**: Portfolio gallery with before/after images
- **Testimonials**: Customer reviews and ratings
- **Team Members**: Staff information and bios
- **Pages**: About, contact, and other static content

## 🎨 Customization

### Colors & Branding

Update the color scheme in `tailwind.config.js`:

```javascript
primary: {
  DEFAULT: "#8B5A3C", // Warm wood brown
  foreground: "hsl(var(--primary-foreground))",
},
secondary: {
  DEFAULT: "#D4A574", // Light wood
  foreground: "hsl(var(--secondary-foreground))",
},
```

### Fonts

The project uses Google Fonts (Inter + Playfair Display). Update `app/globals.css` to change fonts.

### Components

All components are built with Tailwind CSS and can be easily customized. Check the `components/` directory for individual component files.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

The project can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Self-hosted servers

## 📱 SEO & Performance

### SEO Features

- Meta tags and Open Graph
- Structured data (JSON-LD)
- Sitemap generation
- Robots.txt
- Canonical URLs

### Performance Optimizations

- Next.js Image optimization
- Lazy loading
- Code splitting
- Optimized fonts
- Minimal bundle size

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run sanity       # Start Sanity Studio
npm run sanity:build # Build Sanity Studio
npm run sanity:deploy # Deploy Sanity Studio
```

### Code Quality

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Husky for git hooks (optional)

## 📞 Support

For support or questions:

- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Sanity documentation](https://www.sanity.io/docs)
- Open an issue in the repository

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

Built with ❤️ for AJC Bespoke Carpentry
