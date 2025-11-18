'use client'

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { useState, useEffect } from 'react'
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
              className="fixed top-4 right-4 z-50 p-3 rounded-full glass hover:glass-light transition-all duration-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1h0zm4.22 1.78a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41L14.22 3.78zm2.83 2.83a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41l-.71-.71zm0 5.66a1 1 0 001.41-1.41l-.71-.71a1 1 0 00-1.41 1.41l.71.71zM4.22 4.22a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41L4.22 4.22zM2.83 7.78a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41l-.71-.71zm0 5.66a1 1 0 001.41 1.41l.71-.71a1 1 0 00-1.41-1.41l-.71.71zM10 18a1 1 0 01-1-1v-1a1 1 0 112 0v1a1 1 0 01-1 1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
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
