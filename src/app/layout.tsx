import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import clsx from 'clsx'
import Navbar from '../components/navbar'
import Footer from '../components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dundalk Code Club',
  description: 'Learn to code with Code Club',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={clsx(inter.className)}>
      <body className="min-h-screen">
        <main className="mx-auto max-w-5xl p-4">
          <div className="frame p-4 md:p-6">

            <Navbar />

            <div className="mt-4">
              {children}
            </div>

            <Footer />

          </div>
        </main>
      </body>
    </html>
  )
}