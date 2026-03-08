import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { AuthProvider } from '@/lib/authContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'MineFleet - Fleet Management',
  description: 'Mining fleet management and tracking system',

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
    <html lang="en">
      <body className="font-sans antialiased bg-slate-950 text-slate-50">
        <AuthProvider>
          <ProtectedRoute>
            <Navigation />
            <div className="min-h-screen bg-slate-950">
              {children}
            </div>
          </ProtectedRoute>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
