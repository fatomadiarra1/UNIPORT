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
  title: 'UNIPORT — Un seul portail. Un monde de possibilités.',
  description:
    'UNIPORT, la plateforme numérique universelle : IA, développement web & mobile, DevOps, cloud, cybersécurité, data science, formation, emploi, marketplace, finance et plus — réunis dans une expérience unique, rapide et sécurisée.',
  keywords: ['UNIPORT', 'IA', 'cloud', 'cybersécurité', 'développement', 'DevOps', 'data science', 'marketplace', 'formation', 'fintech'],
  authors: [{ name: 'UNIPORT' }],
  openGraph: {
    title: 'UNIPORT — Un seul portail. Un monde de possibilités.',
    description: 'La plateforme numérique universelle : IA, développement, cloud, cybersécurité, formation, finance et plus.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#050816',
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
