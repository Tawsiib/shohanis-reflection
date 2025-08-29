import { useState, useEffect } from 'react'

// Advanced breakpoint system for all device types
export const BREAKPOINTS = {
  xs: 360,    // Small mobile (360p)
  sm: 480,    // Mobile (480p)
  md: 720,    // Mobile landscape (720p)
  lg: 1080,   // Small desktops
  xl: 1440,   // Large desktops
  '2xl': 1920, // Ultra-wide screens
  '3xl': 2560  // 4K and beyond
}

// Device type detection
export const DEVICE_TYPES = {
  MOBILE_SMALL: 'mobile-small',    // 360p
  MOBILE: 'mobile',                // 480p
  TABLET: 'tablet',                // 768p
  DESKTOP: 'desktop',              // 1024p+
  TOUCH: 'touch',                  // Touch devices
  DESKTOP_LARGE: 'desktop-large'   // 1440p+
}

// Image optimization sizes for each breakpoint
export const IMAGE_SIZES = {
  xs: { width: 320, height: 240, quality: 75 },      // 360p devices
  sm: { width: 480, height: 360, quality: 80 },      // 480p devices
  md: { width: 768, height: 576, quality: 85 },      // Tablet
  lg: { width: 1024, height: 768, quality: 90 },     // Small desktop
  xl: { width: 1280, height: 960, quality: 95 },     // Desktop
  '2xl': { width: 1440, height: 1080, quality: 95 }, // Large desktop
  '3xl': { width: 1920, height: 1440, quality: 100 } // Ultra-wide
}

// Spacing system for each breakpoint
export const SPACING = {
  xs: { section: 'py-8', container: 'px-4', gap: 'gap-4' },
  sm: { section: 'py-16', container: 'px-6', gap: 'gap-6' },
  md: { section: 'py-20', container: 'px-8', gap: 'gap-8' },
  lg: { section: 'py-24', container: 'px-12', gap: 'gap-10' },
  xl: { section: 'py-28', container: 'px-16', gap: 'gap-12' },
  '2xl': { section: 'py-32', container: 'px-20', gap: 'gap-14' },
  '3xl': { section: 'py-36', container: 'px-24', gap: 'gap-16' }
}

// Typography scale for each breakpoint
export const TYPOGRAPHY = {
  xs: {
    h1: 'text-2xl',
    h2: 'text-xl',
    h3: 'text-lg',
    body: 'text-sm',
    caption: 'text-xs'
  },
  sm: {
    h1: 'text-3xl',
    h2: 'text-2xl',
    h3: 'text-xl',
    body: 'text-base',
    caption: 'text-sm'
  },
  md: {
    h1: 'text-4xl',
    h2: 'text-3xl',
    h3: 'text-2xl',
    body: 'text-lg',
    caption: 'text-base'
  },
  lg: {
    h1: 'text-5xl',
    h2: 'text-4xl',
    h3: 'text-3xl',
    body: 'text-xl',
    caption: 'text-lg'
  },
  xl: {
    h1: 'text-6xl',
    h2: 'text-5xl',
    h3: 'text-4xl',
    body: 'text-2xl',
    caption: 'text-xl'
  },
  '2xl': {
    h1: 'text-7xl',
    h2: 'text-6xl',
    h3: 'text-5xl',
    body: 'text-3xl',
    caption: 'text-2xl'
  },
  '3xl': {
    h1: 'text-8xl',
    h2: 'text-7xl',
    h3: 'text-6xl',
    body: 'text-4xl',
    caption: 'text-3xl'
  }
}

// Grid system for each breakpoint
export const GRID = {
  xs: { cols: 1, gap: 'gap-4' },
  sm: { cols: 2, gap: 'gap-6' },
  md: { cols: 3, gap: 'gap-8' },
  lg: { cols: 4, gap: 'gap-10' },
  xl: { cols: 5, gap: 'gap-12' },
  '2xl': { cols: 6, gap: 'gap-14' },
  '3xl': { cols: 7, gap: 'gap-16' }
}

// Hook for responsive state management
export const useResponsive = () => {
  const [currentBreakpoint, setCurrentBreakpoint] = useState('xs')
  const [deviceType, setDeviceType] = useState(DEVICE_TYPES.MOBILE_SMALL)
  const [isTouch, setIsTouch] = useState(false)
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      let newBreakpoint = 'xs'
      
      if (width >= BREAKPOINTS['3xl']) newBreakpoint = '3xl'
      else if (width >= BREAKPOINTS['2xl']) newBreakpoint = '2xl'
      else if (width >= BREAKPOINTS.xl) newBreakpoint = 'xl'
      else if (width >= BREAKPOINTS.lg) newBreakpoint = 'lg'
      else if (width >= BREAKPOINTS.md) newBreakpoint = 'md'
      else if (width >= BREAKPOINTS.sm) newBreakpoint = 'sm'
      else newBreakpoint = 'xs'

      setCurrentBreakpoint(newBreakpoint)

      // Set device type
      if (width >= BREAKPOINTS.lg) {
        setDeviceType(DEVICE_TYPES.DESKTOP)
        setIsMobile(false)
      } else if (width >= BREAKPOINTS.md) {
        setDeviceType(DEVICE_TYPES.TABLET)
        setIsMobile(false)
      } else if (width >= BREAKPOINTS.sm) {
        setDeviceType(DEVICE_TYPES.MOBILE)
        setIsMobile(true)
      } else {
        setDeviceType(DEVICE_TYPES.MOBILE_SMALL)
        setIsMobile(true)
      }
    }

    // Check if device is touch
    const checkTouch = () => {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0)
    }

    handleResize()
    checkTouch()
    
    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
    }
  }, [])

  // Helper functions
  const isBreakpoint = (breakpoint) => currentBreakpoint === breakpoint
  const isBreakpointOrAbove = (breakpoint) => {
    const currentIndex = Object.keys(BREAKPOINTS).indexOf(currentBreakpoint)
    const targetIndex = Object.keys(BREAKPOINTS).indexOf(breakpoint)
    return currentIndex >= targetIndex
  }
  const isBreakpointOrBelow = (breakpoint) => {
    const currentIndex = Object.keys(BREAKPOINTS).indexOf(currentBreakpoint)
    const targetIndex = Object.keys(BREAKPOINTS).indexOf(breakpoint)
    return currentIndex <= targetIndex
  }

  // Get responsive values
  const getSpacing = (type) => SPACING[currentBreakpoint]?.[type] || SPACING.xs[type]
  const getTypography = (type) => TYPOGRAPHY[currentBreakpoint]?.[type] || TYPOGRAPHY.xs[type]
  const getGrid = (type) => GRID[currentBreakpoint]?.[type] || GRID.xs[type]
  const getImageSize = () => IMAGE_SIZES[currentBreakpoint] || IMAGE_SIZES.xs

  return {
    currentBreakpoint,
    deviceType,
    isTouch,
    isMobile,
    isBreakpoint,
    isBreakpointOrAbove,
    isBreakpointOrBelow,
    getSpacing,
    getTypography,
    getGrid,
    getImageSize,
    BREAKPOINTS,
    DEVICE_TYPES,
    SPACING,
    TYPOGRAPHY,
    GRID,
    IMAGE_SIZES
  }
}

// Utility functions for responsive design
export const getResponsiveClass = (breakpoint, classes) => {
  if (typeof classes === 'string') return classes
  
  const responsiveClasses = []
  Object.keys(classes).forEach(bp => {
    if (bp === 'default') {
      responsiveClasses.push(classes[bp])
    } else {
      responsiveClasses.push(`${bp}:${classes[bp]}`)
    }
  })
  
  return responsiveClasses.join(' ')
}

export const getResponsiveValue = (breakpoint, values) => {
  if (typeof values === 'string' || typeof values === 'number') return values
  
  // Find the best matching breakpoint
  const breakpointOrder = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
  const currentIndex = breakpointOrder.indexOf(breakpoint)
  
  // Try to find exact match first
  if (values[breakpoint] !== undefined) return values[breakpoint]
  
  // Find closest smaller breakpoint
  for (let i = currentIndex; i >= 0; i--) {
    if (values[breakpointOrder[i]] !== undefined) {
      return values[breakpointOrder[i]]
    }
  }
  
  // Fallback to default or first available
  return values.default || Object.values(values)[0]
}
