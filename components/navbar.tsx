'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const sections = [
    { name: 'Home', href: '/' },
    { name: 'Kindergarten', href: '/kindergarten' },
    { name: 'Elementary', href: '/elementary' },
    { name: 'High School', href: '/high-school' },
    { name: 'Senior High', href: '/senior-high' },
    { name: 'College', href: '/college' },
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Home Link */}
          <Link href="/" className="flex-shrink-0">
            <span className="text-2xl font-bold text-primary">Portfolio</span>
          </Link>

          {/* Desktop Navigation - Right Aligned */}
          <div className="hidden md:flex items-center space-x-1">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                data-interactive="true"
                className="relative px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {isActive(section.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {section.name}
              </Link>
            ))}
          </div>

          {/* Theme Toggle and Mobile Menu Button - Right Side */}
          <div className="flex items-center space-x-4">
            {isMounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                data-interactive="true"
                className="p-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-foreground" />
                ) : (
                  <Moon className="w-5 h-5 text-foreground" />
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              data-interactive="true"
              className="md:hidden p-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pb-4"
          >
            <div className="flex flex-col space-y-1">
              {sections.map((section) => (
                <Link
                  key={section.href}
                  href={section.href}
                  data-interactive="true"
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive(section.href)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground/80 hover:bg-secondary'
                    }`}
                >
                  {section.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
