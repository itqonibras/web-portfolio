import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nibras Itqon Ihsani',
  description: 'An Information Systems student passionate about Full Stack Development and UI/UX.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
