import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Providers from './providers'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans', preload: false })

export const metadata: Metadata = {
  title: 'Product Catalog',
  description: 'Multi-category product catalog — Cars, Bikes, Phones, Computers',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
