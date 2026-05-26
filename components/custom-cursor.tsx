'use client'

import { useState, useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isMounted, setIsMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [isOverInteractive, setIsOverInteractive] = useState(false)
  const { theme } = useTheme()
  const trailRef = useRef<Array<{ x: number; y: number; id: number }>>([])
  const trailCountRef = useRef(0)

  // Initialize on mount to avoid hydration issues
  useEffect(() => {
    setIsMounted(true)
    
    // Detect touch device
    const isTouchable = () => {
      return (
        (typeof window !== 'undefined' &&
          ('ontouchstart' in window ||
            (navigator && navigator.maxTouchPoints > 0))) ||
        false
      )
    }
    setIsTouchDevice(isTouchable())
  }, [])

  // Track mouse position
  useEffect(() => {
    if (!isMounted || isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)

      // Check if hovering over interactive elements
      const element = document.elementFromPoint(e.clientX, e.clientY)
      const isInteractive =
        element instanceof HTMLElement &&
        (element.getAttribute('data-interactive') === 'true' ||
          element.tagName === 'BUTTON' ||
          element.tagName === 'A' ||
          element.tagName === 'INPUT' ||
          element.tagName === 'TEXTAREA' ||
          element.tagName === 'SELECT' ||
          element.classList.contains('interactive') ||
          element.closest('[data-interactive="true"]') ||
          element.closest('button') ||
          element.closest('a'))

      setIsOverInteractive(!!isInteractive)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isMounted, isTouchDevice])

  // Determine glow colors based on theme
  const getGlowColors = () => {
    if (theme === 'dark') {
      return {
        primary: 'rgb(59, 130, 246)', // light blue
        glow: 'rgba(59, 130, 246, 0.4)',
        trail: 'rgba(59, 130, 246, 0.2)',
      }
    } else {
      return {
        primary: 'rgb(37, 99, 235)', // darker blue
        glow: 'rgba(37, 99, 235, 0.3)',
        trail: 'rgba(37, 99, 235, 0.15)',
      }
    }
  }

  const colors = getGlowColors()

  if (!isMounted || isTouchDevice || !isVisible || isOverInteractive) {
    return null
  }

  return (
    <>
      {/* Main cursor dot */}
      <div
        className="pointer-events-none fixed z-50 mix-blend-lighten"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: '8px',
          height: '8px',
          transform: 'translate(-50%, -50%)',
          backgroundColor: colors.primary,
          borderRadius: '50%',
          boxShadow: `0 0 20px ${colors.glow}, 0 0 40px ${colors.glow}`,
          transition: 'box-shadow 0.1s ease-out',
        }}
      />

      {/* Outer glow ring */}
      <div
        className="pointer-events-none fixed z-49 mix-blend-screen"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: '24px',
          height: '24px',
          transform: 'translate(-50%, -50%)',
          border: `1px solid ${colors.glow}`,
          borderRadius: '50%',
          boxShadow: `inset 0 0 12px ${colors.trail}`,
          opacity: 0.6,
        }}
      />

      {/* Trailing effect */}
      <div
        className="pointer-events-none fixed z-48"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: '16px',
          height: '16px',
          transform: 'translate(-50%, -50%)',
          backgroundColor: colors.trail,
          borderRadius: '50%',
          filter: 'blur(2px)',
          opacity: 0.4,
        }}
      />
    </>
  )
}
