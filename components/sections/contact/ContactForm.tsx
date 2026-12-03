'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { totemContact } from '@/data/constants'
import { subscribeToFunnel, type FunnelTrack } from '@/lib/funnel-bus'
import { trackConversionEvent, trackFunnelSubmit } from '@/lib/analytics'

export default function ContactForm() {
  const [track, setTrack] = useState<FunnelTrack>('services')
  const [selectedTopic, setSelectedTopic] = useState<string>(totemContact.servicesTopics[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    return subscribeToFunnel(({ track: nextTrack, topic }) => {
      setSubmitted(false)
      setErrorMsg(null)
      setTrack(nextTrack)
      const fallbackTopic =
        nextTrack === 'services' ? totemContact.servicesTopics[0] : totemContact.velocityTopics[0]
      setSelectedTopic(topic ?? fallbackTopic)
    })
  }, [])

  const topics = track === 'services' ? totemContact.servicesTopics : totemContact.velocityTopics

  const handleTrackSwitch = (nextTrack: FunnelTrack) => {
    setTrack(nextTrack)
    setSubmitted(false)
    setErrorMsg(null)
    setSelectedTopic(
      nextTrack === 'services' ? totemContact.servicesTopics[0] : totemContact.velocityTopics[0],
    )
    trackConversionEvent('funnel_track_switched', { track: nextTrack })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMsg(null)

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete your name, work email, and brief context.')
      return
    }

    setSubmitting(true)
    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

    try {
      if (web3Key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `[Totem Tech ${track.toUpperCase()}] ${selectedTopic} — ${name}`,
            funnel_track: track,
            topic: selectedTopic,
            name,
            email,
            company,
            message,
          }),
        })
        if (!res.ok) {
          throw new Error('Request could not be sent right now.')
        }
      }

      trackFunnelSubmit(track, selectedTopic)
      setSubmitted(true)
    } catch {
      setErrorMsg('Unable to submit right now. Please reach out via the studio email listed.')
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setSubmitted(false)
    setErrorMsg(null)
    setName('')
    setEmail('')
    setCompany('')
    setMessage('')
  }

  return (
    <div className="funnel-form-shell">
      <div className="funnel-switcher" role="tablist" aria-label="Select enquiry track">
        <button
          type="button"
          role="tab"
          aria-selected={track === 'services'}
          onClick={() => handleTrackSwitch('services')}
          className={`funnel-tab${track === 'services' ? ' active' : ''}`}
        >
          <span>01 · Custom Services</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={track === 'velocity'}
          onClick={() => handleTrackSwitch('velocity')}
          className={`funnel-tab${track === 'velocity' ? ' active' : ''}`}
        >
          <span>02 · Velocity (SaaS)</span>
        </button>
      </div>

      {submitted ? (
        <div className="form-success-card" role="status" aria-live="polite">
          <div className="form-success-icon" aria-hidden="true">
            <CheckCircle2 size={24} />
          </div>
          <span className="segment-kicker segment-kicker--emerald">
            {track === 'services' ? 'SERVICES ENQUIRY RECEIVED' : 'VELOCITY DEMO REQUESTED'}
          </span>
          <h3 className="h5 title" style={{ marginTop: '6px' }}>
            {track === 'services'
              ? 'Discovery Conversation Scheduled Next'
              : 'Velocity Team Evaluation Queued'}
          </h3>
          <p className="section-text" style={{ marginTop: '10px' }}>
            Thank you, <strong>{name}</strong>. Your <strong>{selectedTopic}</strong> brief under{' '}
            <strong>{track === 'services' ? 'Totem Services' : 'Velocity AI'}</strong> has been
            received—our senior leadership team will respond directly within one business day.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="btn-ghost-emerald"
            style={{ marginTop: '22px' }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="topic-chips-wrap">
            <p className="topic-chips-label">
              {track === 'services'
                ? 'Which business bottleneck are you addressing?'
                : 'How would your team like to explore Velocity?'}
            </p>
            <div className="topic-chips" role="group" aria-label="Enquiry focus">
              {topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`topic-chip${selectedTopic === topic ? ' active' : ''}`}
                  aria-pressed={selectedTopic === topic}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="contact-form-row">
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={track === 'services' ? 'Name & Role (e.g. Founder)' : 'Your Full Name'}
              autoComplete="name"
              required
              className="input-field"
            />

            <input
              type="email"
              name="email_address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work Email Address"
              autoComplete="email"
              required
              className="input-field"
              suppressHydrationWarning
            />
          </div>

          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={
              track === 'services'
                ? 'Company Name or Current Website (Optional)'
                : 'Organization & Team Size (Optional)'
            }
            autoComplete="organization"
            className="input-field"
          />

          <textarea
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              track === 'services'
                ? 'Describe the manual leak, legacy friction, or product you want built...'
                : 'Where is your team hitting AI friction or low adoption today?'
            }
            required
            className="input-field contact-textarea"
          />

          {errorMsg && (
            <p className="form-error-msg" role="alert">
              {errorMsg}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn btn:hover">
            <span className="span">
              {submitting
                ? 'Validating...'
                : track === 'services'
                  ? 'Request Discovery Call'
                  : 'Request Velocity Demo'}
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  )
}
