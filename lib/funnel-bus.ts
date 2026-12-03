export type FunnelTrack = 'services' | 'velocity'

export interface FunnelSelectionDetail {
  track: FunnelTrack
  topic?: string
}

const FUNNEL_EVENT_NAME = 'totem:funnel-select'
const CHAPTER_EVENT_NAME = 'totem:showcase-jump'

/**
 * Dispatches a cross-section funnel intent event and smoothly scrolls
 * to the `#contact` conversion hub without requiring a page-level Client Provider.
 */
export function navigateToFunnel(detail: FunnelSelectionDetail): void {
  if (typeof window === 'undefined') return

  window.dispatchEvent(new CustomEvent<FunnelSelectionDetail>(FUNNEL_EVENT_NAME, { detail }))

  const target = document.getElementById('contact')
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * Subscribes to cross-section funnel selection events inside `<ContactForm />`.
 */
export function subscribeToFunnel(handler: (_detail: FunnelSelectionDetail) => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<FunnelSelectionDetail>
    if (customEvent.detail) {
      handler(customEvent.detail)
    }
  }

  window.addEventListener(FUNNEL_EVENT_NAME, listener)
  return () => window.removeEventListener(FUNNEL_EVENT_NAME, listener)
}

/**
 * Jumps directly to a named chapter inside `<ScrollShowcase />` (works across
 * both pinned desktop ScrollTrigger and stacked mobile viewports).
 */
export function navigateToShowcaseChapter(chapterId: string): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent<{ chapterId: string }>(CHAPTER_EVENT_NAME, { detail: { chapterId } }),
  )
}

export function subscribeToChapterJump(handler: (_chapterId: string) => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<{ chapterId: string }>
    if (customEvent.detail?.chapterId) {
      handler(customEvent.detail.chapterId)
    }
  }

  window.addEventListener(CHAPTER_EVENT_NAME, listener)
  return () => window.removeEventListener(CHAPTER_EVENT_NAME, listener)
}
