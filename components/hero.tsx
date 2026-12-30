import Image from 'next/image'

import { LiveTrackerLink } from '@/components/live-tracker-link'

export function Hero() {
  return (
    <header id="top" className="bg-background">
      <div className="mx-auto grid w-full max-w-312 items-center gap-10 px-5 pb-14 pt-32 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:pb-24 md:pt-40">
        <div>
          <span className="mb-5 inline-flex items-center rounded-full bg-muted px-3.5 py-1.5 text-[0.8125rem] font-semibold leading-[1.3] text-brand-deep">
            AI for good
          </span>
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.5rem]">
            We help organisations unlock neurodivergent talent — at scale.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg md:mt-6">
            Deploy Tessa, our AI interview coach, into your programme and give every single person
            real interview practice — the kind that actually changes lives.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="https://calendly.com/owen-murray-urhired/tessa-demo-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-foreground px-7 py-3 text-[1.0625rem] font-semibold text-background transition-colors hover:bg-brand-deep"
            >
              Book a demo
            </a>
            <a
              href="#partner"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-foreground bg-background px-7 py-3 text-[1.0625rem] font-semibold text-foreground transition-colors hover:bg-muted"
            >
              See how the pilot works
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-border pt-6">
            <p className="flex items-center gap-3">
              <span className="font-heading text-4xl font-semibold leading-none text-primary">
                78%
              </span>
              <span className="max-w-44 text-sm leading-snug text-muted-foreground">
                of our users got a job within 6 weeks
              </span>
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[0.8125rem] font-semibold text-muted-foreground">Backed by</span>
              <Image
                src="/assets/enterprise-ireland.png"
                alt="Enterprise Ireland"
                width={185}
                height={75}
                className="h-12 w-auto rounded-md object-contain"
              />
            </div>
          </div>
          <div className="mt-4">
            <LiveTrackerLink />
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/assets/tessa-body-2.png"
            alt="Tessa, the URHired AI interview coach"
            width={520}
            height={520}
            priority
            sizes="(min-width: 768px) 320px, 240px"
            className="w-full max-w-60 object-contain drop-shadow-xl md:max-w-xs"
          />
        </div>
      </div>
    </header>
  )
}
