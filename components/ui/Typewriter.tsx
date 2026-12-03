'use client'

import React, { useEffect, useRef } from 'react'

interface Props {
  lines: string[]
  mode?: 'stack' | 'cycle'
}

export default function Typewriter({ lines, mode = 'stack' }: Props) {
  const refs = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    let cancelled = false

    if (mode === 'cycle') {
      const el = refs.current[0]
      if (!el || lines.length === 0) return

      let phraseIndex = 0

      const typePhrase = () => {
        if (cancelled) return
        const phrase = lines[phraseIndex]
        let charIndex = 0
        el.textContent = ''
        el.classList.add('typing')
        el.classList.remove('done')

        const tick = () => {
          if (cancelled) return
          if (charIndex < phrase.length) {
            el.textContent += phrase.charAt(charIndex)
            charIndex++
            timers.push(setTimeout(tick, 48))
          } else {
            el.classList.remove('typing')
            el.classList.add('done')
            timers.push(
              setTimeout(() => {
                if (cancelled) return
                phraseIndex = (phraseIndex + 1) % lines.length
                typePhrase()
              }, 2000),
            )
          }
        }
        tick()
      }

      timers.push(setTimeout(typePhrase, 450))

      return () => {
        cancelled = true
        timers.forEach(clearTimeout)
        if (el) {
          el.textContent = lines[0] ?? ''
          el.classList.remove('typing', 'done')
        }
      }
    }

    let currentLine = 0

    const typeWriterLine = (lineElement: HTMLSpanElement, text: string, cb?: () => void) => {
      let index = 0
      lineElement.textContent = ''
      lineElement.classList.add('typing')

      const tick = () => {
        if (cancelled) return
        if (index < text.length) {
          lineElement.textContent += text.charAt(index)
          index++
          timers.push(setTimeout(tick, 50))
        } else {
          lineElement.classList.remove('typing')
          lineElement.classList.add('done')
          if (cb) cb()
        }
      }
      tick()
    }

    const typeNextLine = () => {
      if (cancelled) return
      if (currentLine < refs.current.length) {
        const el = refs.current[currentLine]
        if (!el) return
        typeWriterLine(el, lines[currentLine], () => {
          currentLine++
          timers.push(setTimeout(typeNextLine, 300))
        })
      } else {
        timers.push(
          setTimeout(() => {
            if (cancelled) return
            currentLine = 0
            refs.current.forEach((line) => {
              if (line) {
                line.classList.remove('done')
                line.textContent = ''
              }
            })
            typeNextLine()
          }, 1000),
        )
      }
    }

    timers.push(setTimeout(typeNextLine, 800))

    const currentRefs = refs.current

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      currentRefs.forEach((line) => {
        if (line) {
          line.textContent = ''
          line.classList.remove('typing', 'done')
        }
      })
    }
  }, [lines, mode])

  if (mode === 'cycle') {
    return (
      <span
        className="typewriter-line typewriter-cycle"
        ref={(el) => {
          refs.current[0] = el
        }}
      >
        {lines[0] ?? ''}
      </span>
    )
  }

  return (
    <>
      {lines.map((l, i) => (
        <span
          key={i}
          className="typewriter-line"
          data-typewriter={l}
          ref={(el) => {
            refs.current[i] = el
          }}
        />
      ))}
    </>
  )
}
