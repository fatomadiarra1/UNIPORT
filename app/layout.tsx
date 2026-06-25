import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space'
})

export const metadata: Metadata = {
  title: 'Portfolio | Expert Réseaux, Cybersécurité & Développement Web',
  description: 'Portfolio professionnel - Spécialiste en maintenance réseaux, cybersécurité et développement web moderne. Solutions digitales sécurisées et performantes.',
  keywords: ['cybersécurité', 'réseaux', 'développement web', 'React', 'Next.js', 'Cisco', 'Kali Linux'],
  authors: [{ name: 'Votre Nom' }],
  openGraph: {
    title: 'Portfolio | Expert Réseaux, Cybersécurité & Développement Web',
    description: 'Spécialiste en maintenance réseaux, cybersécurité et développement web moderne.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f1a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
