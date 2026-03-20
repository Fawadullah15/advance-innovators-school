import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Advance Innovator School System | Where Young Minds Grow',
  description: 'Advance Innovator School System - A premium primary and middle school in Mardan, KPK, Pakistan. Where young minds grow with knowledge, discipline, and confidence.',
  keywords: ['school', 'education', 'Mardan', 'Pakistan', 'primary school', 'middle school', 'advance innovator'],
  authors: [{ name: 'Advance Innovator School System' }],
  openGraph: {
    title: 'Advance Innovator School System',
    description: 'Where young minds grow with knowledge, discipline, and confidence.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
