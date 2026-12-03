import type Lenis from 'lenis'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

// Global declarations for non-TS assets and third-party modules without types
declare module '*.css'
declare module '*.scss'
declare module '*.png'
declare module '*.jpg'
declare module '*.jpeg'
declare module '*.svg'

// three.js and examples declarations (install @types/three later for full types)
declare module 'three'
declare module 'three/examples/jsm/controls/OrbitControls'
