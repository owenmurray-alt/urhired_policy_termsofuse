'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { BOOK_DEMO_URL, navLinks } from '@/lib/site-links'

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function closeOnOutsidePress(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-2 sm:size-14"
      >
        {open ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full mt-2 rounded-[2rem] bg-ink p-4 shadow-float"
      >
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <li key={link.sectionId}>
              <a
                href={`/#${link.sectionId}`}
                onClick={close}
                className="flex min-h-12 items-center rounded-full px-4 font-medium text-ink-foreground transition-colors hover:bg-ink-foreground/10"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-col gap-2.5 border-t border-ink-foreground/15 pt-4 sm:flex-row">
          <a
            href="/#get-the-app"
            onClick={close}
            className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-ink-foreground px-5 font-semibold text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink"
          >
            Get the app
          </a>
          <a
            href={BOOK_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-background px-5 font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Book an intro
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  )
}
