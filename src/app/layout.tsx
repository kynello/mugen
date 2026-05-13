import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MUGEN® — A design studio, built different.',
  description: 'Mugen is a design studio built different. No pitches. No proposals. No project management theater. Just exceptional work from senior designers who become an extension of your team.',
  keywords: 'design studio, brand identity, product design, digital design, Toronto',
  openGraph: {
    title: 'MUGEN® — A design studio, built different.',
    description: 'Exceptional design work from senior designers who become an extension of your team.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
