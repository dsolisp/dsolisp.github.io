import { useEffect, useId, useRef, useState } from 'react'
import { useLocale } from '../i18n/LocaleContext.tsx'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const

const SAMURAI = 'samurai'

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false
  const tag = el.tagName
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    el.isContentEditable
  )
}

/**
 * Night City easter egg — Konami code or type "samurai".
 * Hiring-safe twist on the classic line, tied to Gavel.
 */
export default function CyberEgg() {
  const { t } = useLocale()
  const egg = t.cyberEgg
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const konamiRef = useRef(0)
  const typedRef = useRef('')

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    const unlock = () => {
      setOpen(true)
      setHint(false)
      konamiRef.current = 0
      typedRef.current = ''
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        return
      }
      if (open || isTypingTarget(e.target)) return

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const expect = KONAMI[konamiRef.current]
      if (key === expect || (expect.length === 1 && key === expect)) {
        konamiRef.current += 1
        if (konamiRef.current === KONAMI.length) unlock()
      } else {
        konamiRef.current = key === KONAMI[0] ? 1 : 0
      }

      if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
        typedRef.current = (typedRef.current + e.key.toLowerCase()).slice(-SAMURAI.length)
        if (typedRef.current === SAMURAI) unlock()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button
        type="button"
        className="cyber-egg-hint"
        onClick={() => setHint((h) => !h)}
        aria-expanded={hint}
        title={egg.hintTitle}
      >
        2077
      </button>
      {hint && !open && (
        <span className="cyber-egg-tip" role="status">
          {egg.hint}
        </span>
      )}

      {open && (
        <div
          className="cyber-egg"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="cyber-egg-panel">
            <p className="cyber-egg-kicker">{egg.kicker}</p>
            <h2 id={titleId} className="cyber-egg-title">
              {egg.title}
            </h2>
            <p className="cyber-egg-line">{egg.line}</p>
            <pre className="cyber-egg-cli" aria-hidden="true">
              <code>
                <span className="cli-prompt">$</span> gavel audit night-city/
                {'\n'}
                <span className="cli-ok">✓</span> no-static-waits
                {'\n'}
                <span className="cli-accent">Verdict</span> · gate ready · never fade away
              </code>
            </pre>
            <p className="cyber-egg-tag">{egg.tag}</p>
            <button
              ref={closeRef}
              type="button"
              className="btn btn-primary cyber-egg-close"
              onClick={() => setOpen(false)}
            >
              {egg.close}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
