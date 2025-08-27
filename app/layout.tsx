import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Analytics } from '@/components/analytics'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'AJC Bespoke Carpentry - Custom Woodwork & Joinery Services',
    template: '%s | AJC Bespoke Carpentry'
  },
  description: 'Professional bespoke carpentry services including fitted wardrobes, alcove units, kitchens, and custom woodwork. Quality craftsmanship in London and surrounding areas.',
  keywords: ['bespoke carpentry', 'fitted wardrobes', 'alcove units', 'kitchens', 'custom woodwork', 'joinery', 'London'],
  authors: [{ name: 'AJC Bespoke Carpentry' }],
  creator: 'AJC Bespoke Carpentry',
  publisher: 'AJC Bespoke Carpentry',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ajcbespokecarpentry.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://ajcbespokecarpentry.com',
    title: 'AJC Bespoke Carpentry - Custom Woodwork & Joinery Services',
    description: 'Professional bespoke carpentry services including fitted wardrobes, alcove units, kitchens, and custom woodwork. Quality craftsmanship in London and surrounding areas.',
    siteName: 'AJC Bespoke Carpentry',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AJC Bespoke Carpentry - Professional Woodwork Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AJC Bespoke Carpentry - Custom Woodwork & Joinery Services',
    description: 'Professional bespoke carpentry services including fitted wardrobes, alcove units, kitchens, and custom woodwork.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#8B5A3C" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
