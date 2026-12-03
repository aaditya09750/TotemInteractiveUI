import { track } from '@vercel/analytics'
import type { FunnelTrack } from './funnel-bus'

type AnalyticsPayload = Record<string, string | number | boolean>

/**
 * Fires typed business-outcome conversion events via Vercel Analytics.
 * Keeps event naming aligned with the Services and Velocity funnels.
 */
export function trackConversionEvent(eventName: string, payload: AnalyticsPayload): void {
  try {
    track(eventName, payload)
  } catch {
    // Non-blocking: analytics failure must never break conversion UI
  }
}

export function trackFunnelCTA(trackType: FunnelTrack, location: string, topic?: string): void {
  trackConversionEvent(trackType === 'services' ? 'services_cta_click' : 'velocity_cta_click', {
    location,
    ...(topic ? { topic } : {}),
  })
}

export function trackFunnelSubmit(trackType: FunnelTrack, topic: string): void {
  trackConversionEvent(
    trackType === 'services' ? 'services_enquiry_submitted' : 'velocity_demo_submitted',
    { topic },
  )
}
