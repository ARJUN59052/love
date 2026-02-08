import React from "react"
import type { Metadata, Viewport } from 'next'
import { Dancing_Script, Quicksand } from 'next/font/google'

import './globals.css'

const _dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-cursive',
})
const _quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#f5c6d0',
}

export const metadata: Metadata = {
  title: 'Will You Be Mine Forever?',
  description: 'A special love proposal just for you',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_dancingScript.variable} ${_quicksand.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
