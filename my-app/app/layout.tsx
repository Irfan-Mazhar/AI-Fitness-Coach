'use client'

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react';
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDark = localStorage.getItem('darkMode') === 'true' || 
      window.matchMedia('(prefers-color-scheme: dark)').matches
    setDarkMode(isDark)
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('darkMode', 'false')
    }
  }, [darkMode, mounted])

  const toggleDarkMode = () => setDarkMode(!darkMode)

  return (
    <html lang="en" className={darkMode ? 'dark' : ''}>
      <body className={`font-sans antialiased`}>
        {mounted && (
          <>
            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="no-print fixed top-4 right-4 z-50 p-3 rounded-full glass hover:glass-light hover:cursor-pointer transition-all duration-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun />
              ) : (
                <Moon />
              )}
            </button>
            {children}
          </>
        )}
        <Analytics />
      </body>
    </html>
  )
}
