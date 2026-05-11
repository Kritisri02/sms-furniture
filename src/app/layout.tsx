import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { LangProvider } from '@/lib/langContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'S.M.S Furniture - Premium Furniture Store in Kanpur',
  description: 'Authorized Sleepwell Showroom. Premium home & office furniture. Established 2005. Kanpur, UP.',
  keywords: 'furniture kanpur, sleepwell mattress, nilkamal, godrej furniture, sofa, bed, almirah',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-gray-50 min-h-screen flex flex-col`}>
        <LangProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="bottom-right" />
        </LangProvider>
      </body>
    </html>
  )
}
