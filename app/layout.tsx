import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Desert Life RP | حياة الصحراء - Server Dashboard',
  description: 'FiveM Roleplay Server Management Dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-darker text-white">{children}</body>
    </html>
  )
}
