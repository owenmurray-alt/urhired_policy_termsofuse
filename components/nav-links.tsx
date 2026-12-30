'use client'

import { useEffect, useState } from 'react'

const links = [
  { label: 'How it works', sectionId: 'how-it-works' },
  { label: 'For organisations', sectionId: 'who' },
  { label: 'Impact', sectionId: 'results' },
  { label: 'Security', sectionId: 'faq' },
]

export function NavLinks() {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.sectionId))
      .filter((section): section is HTMLElement => section !== null)
    if (sections.length === 0) return

    const inView = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id)
          else inView.delete(entry.target.id)
        }
        setActiveId(links.find((link) => inView.has(link.sectionId))?.sectionId ?? null)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <ul className="hidden items-center gap-3 lg:flex">
      {links.map((link) => {
        const isActive = link.sectionId === activeId
        return (
          <li key={link.sectionId}>
            <a
              href={`/#${link.sectionId}`}
              aria-current={isActive ? 'location' : undefined}
              className={`inline-flex items-center rounded-full px-3.5 py-2 text-sm leading-[1.4] transition-colors ${
                isActive
                  ? 'bg-primary font-medium text-primary-foreground'
                  : 'text-brand-soft hover:text-ink-foreground'
              }`}
            >
              {link.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
