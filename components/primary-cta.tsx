import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'

type PrimaryCtaProps = {
  href: string
  children: ReactNode
  external?: boolean
  className?: string
}

export function PrimaryCta({ href, children, external = false, className }: PrimaryCtaProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'button-glow inline-flex h-15 items-center justify-center gap-3 rounded-full px-10 text-[1.0625rem] font-semibold leading-[1.2] text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-5" />
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  )
}
