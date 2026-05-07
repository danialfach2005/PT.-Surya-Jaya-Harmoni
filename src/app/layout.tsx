import type { Metadata } from 'next'
import { siteConfig } from '@/core/config/site'
import { ReduxProvider } from '@/shared/components/ReduxProvider'
import DebugProvider from '@/core/debug/DebugProvider'
import Navbar from '@/shared/components/Navbar'
import Footer from '@/shared/components/Footer'
import WhatsAppFloat from '@/shared/components/WhatsAppFloat'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'sparepart alat berat',
    'supplier sparepart',
    'suku cadang alat berat',
    'sparepart excavator',
    'sparepart bulldozer',
    'konsultasi alat berat',
    'supply chain alat berat',
    'Komatsu parts',
    'Caterpillar parts',
    'Hitachi parts',
    'heavy equipment supplier',
    'B2B supplier Indonesia',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <ReduxProvider>
          <DebugProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </DebugProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
