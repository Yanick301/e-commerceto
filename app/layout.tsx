import type { Metadata } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/lib/cart-context'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: {
    default: 'EZCENTIALS - Luxusmode & Fitness Premium',
    template: '%s | EZCENTIALS'
  },
  description: 'Entdecken Sie EZCENTIALS, Ihr Ziel für Premium-Luxus. Exklusive Kollektionen für Herren, Damen und Fitness. 200+ hochwertige Artikel.',
  keywords: ['luxusmode', 'premium fashion', 'fitness luxe', 'designer mode', 'e-commerce', 'luxury clothing'],
  authors: [{ name: 'EZCENTIALS' }],
  creator: 'EZCENTIALS',
  publisher: 'EZCENTIALS',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ezcentials.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: '/',
    title: 'EZCENTIALS - Luxusmode & Fitness Premium',
    description: 'Entdecken Sie EZCENTIALS, Ihr Ziel für Premium-Luxus. Exklusive Kollektionen für Herren, Damen und Fitness.',
    siteName: 'EZCENTIALS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EZCENTIALS - Luxusmode & Fitness Premium',
    description: 'Entdecken Sie EZCENTIALS, Ihr Ziel für Premium-Luxus. Exklusive Kollektionen für Herren, Damen und Fitness.',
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
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <head>
        <meta name="theme-color" content="#f5e6d3" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`font-sans antialiased`}>
        <LanguageProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
