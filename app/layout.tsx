import type { Metadata, Viewport } from 'next'
import { Inter, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
})

export const metadata: Metadata = {
  title: 'CryptoTerminal | Premium Crypto Analytics',
  description: 'Real-time crypto analytics platform with advanced charts, DeFi metrics, and comprehensive market data. Track TVL, Volume, Fees, and Revenue.',
  keywords: ['crypto', 'analytics', 'DeFi', 'blockchain', 'trading', 'market data'],
  authors: [{ name: 'CryptoTerminal' }],
  openGraph: {
    title: 'CryptoTerminal | Premium Crypto Analytics',
    description: 'Real-time crypto analytics platform with advanced charts and DeFi metrics.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CryptoTerminal | Premium Crypto Analytics',
    description: 'Real-time crypto analytics platform with advanced charts and DeFi metrics.',
  },
}

export const viewport: Viewport = {
  themeColor: '#FFD700',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable} dark bg-background`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
