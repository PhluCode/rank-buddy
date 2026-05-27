import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'RankBuddy — Find Your Squad',
  description: 'Connect with competitive teammates who match your rank and playstyle.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="min-h-screen bg-[#0a0a0a] text-white font-sans">
        <Header />
        {children}
      </body>
    </html>
  )
}
