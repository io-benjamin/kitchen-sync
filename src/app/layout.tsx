import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KitchenSync - Smart Inventory for Restaurants',
  description: 'Connect to your POS system, track inventory based on sales, reduce food waste, and gain real-time insights for your restaurant.',
  keywords: ['restaurant', 'inventory', 'POS', 'Clover', 'Toast', 'food waste', 'kitchen management'],
  authors: [{ name: 'KitchenSync' }],
  openGraph: {
    title: 'KitchenSync - Smart Inventory for Restaurants',
    description: 'Connect to your POS system, track inventory based on sales, reduce food waste.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
