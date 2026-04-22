import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Ahmad Haris - Software Engineer & Frontend Developer',
  description: 'Modern portfolio of Ahmad Haris, a passionate Software Engineering student specializing in React, JavaScript, and responsive UI design. View my projects and get in touch.',
  generator: 'v0.app',
  keywords: 'Software Engineer, Frontend Developer, React, JavaScript, Web Development, Portfolio, Karachi',
  authors: [{ name: 'Ahmad Haris', url: 'https://github.com/AhmadHaris590' }],
  openGraph: {
    title: 'Ahmad Haris - Software Engineer & Frontend Developer',
    description: 'Modern portfolio showcasing projects, skills, and experience in web development.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
