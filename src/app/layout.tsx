import type { Metadata } from 'next'
import { Nunito, Source_Sans_3 } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const display = Nunito({ subsets: ['latin'], variable: '--font-display' })
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Care at Call Gloucestershire Ltd',
  description: 'Home care services in Gloucestershire.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
