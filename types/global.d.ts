// Global Window augmentation for Lenis smooth scroll instance
interface Window {
  __lenis?: import('lenis').default
}

// Global declarations for non-TS assets
declare module '*.css'
declare module '*.scss'
declare module '*.png'
declare module '*.jpg'
declare module '*.jpeg'
declare module '*.svg'
declare module '*.webp'
declare module '*.avif'
