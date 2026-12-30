import Image from 'next/image'
import Link from 'next/link'

import { NavLinks } from '@/components/nav-links'

export function SiteNav() {
  return (
    <div className="sticky top-0 z-50 h-0">
      <div className="px-4 pt-5 sm:px-6">
        <nav
          aria-label="Main"
          className="mx-auto flex w-full max-w-300 items-center justify-between gap-4 rounded-full bg-ink p-1 text-ink-foreground lg:gap-10"
        >
          <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-full px-3.5 lg:w-35">
            <Image
              src="/figma/tessa-avatar.webp"
              alt=""
              width={176}
              height={166}
              className="size-11 shrink-0 rounded-full object-cover"
            />
            <span className="flex shrink-0 flex-col whitespace-nowrap">
              <span className="font-heading text-2xl font-semibold leading-[1.2]">Tessa</span>
              <span className="text-[0.8125rem] leading-[1.3]">by URHired</span>
            </span>
            <Image
              src="/figma/neurodiversity-infinity.webp"
              alt="Neurodiversity infinity symbol"
              width={160}
              height={82}
              className="hidden size-9.5 shrink-0 object-contain sm:block"
            />
          </Link>

          <NavLinks />

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href="/#get-the-app"
              className="hidden items-center rounded-full border border-ink-foreground px-5.5 py-3.5 text-sm font-semibold leading-[1.4] transition-colors hover:bg-ink-foreground hover:text-ink md:inline-flex"
            >
              Get the app
            </a>
            <a
              href="https://calendly.com/owen-murray-urhired/tessa-demo-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full border border-foreground bg-background px-5 text-[1.0625rem] font-semibold leading-[1.2] text-foreground transition-colors hover:bg-muted sm:w-40"
            >
              Book a demo
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}
