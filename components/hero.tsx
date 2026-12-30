import Image from 'next/image'
import {
  Captions,
  ClipboardList,
  MessageCircleQuestion,
  MessagesSquare,
  Sparkles,
  Timer,
  Video,
} from 'lucide-react'

import { HeroPhones } from '@/components/hero-phones'
import { PrimaryCta } from '@/components/primary-cta'
import { BOOK_DEMO_URL } from '@/lib/site-links'

const floatingTiles = [
  { Icon: MessagesSquare, position: 'left-[4.9%] top-[212px]' },
  { Icon: MessageCircleQuestion, position: 'left-[13%] top-[357px] -rotate-8' },
  { Icon: ClipboardList, position: 'left-[8%] top-[560px]' },
  { Icon: Video, position: 'left-[16.2%] top-[730px] -rotate-10' },
  { Icon: Timer, position: 'right-[3.6%] top-[212px]' },
  { Icon: Captions, position: 'right-[11.7%] top-[357px] rotate-8' },
  { Icon: null, position: 'right-[7%] top-[562px]' },
  { Icon: Sparkles, position: 'right-[15%] top-[725px] rotate-10' },
]

export function Hero() {
  return (
    <header id="top" className="hero-backdrop relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 mx-auto hidden max-w-360 xl:block">
        {floatingTiles.map(({ Icon, position }) => (
          <span
            key={position}
            className={`surface-card absolute flex size-22 items-center justify-center rounded-[1.75rem] ${position}`}
          >
            {Icon ? (
              <Icon className="size-9 text-brand-2" strokeWidth={1.75} />
            ) : (
              <Image
                src="/figma/neurodiversity-infinity.webp"
                alt=""
                width={160}
                height={82}
                className="w-11 object-contain"
              />
            )}
          </span>
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-312 flex-col items-center px-5 pt-28 sm:px-6 md:pt-32">
        <h1 className="max-w-272 text-center font-heading text-[2rem] font-semibold leading-[1.15] text-ink text-balance sm:text-5xl lg:text-[3.5rem] xl:text-wrap">
          <span className="block">Give every jobseeker you support</span>{' '}
          <span className="block text-primary">
            <span className="hand-underline">their own AI interview coach.</span>
          </span>
        </h1>
        <p className="mt-6 max-w-190 text-center leading-[1.4] text-foreground text-pretty">
          Tessa gives your jobseekers, including neurodivergent people, the interview practice to
          show what they can do.{' '}
          <span className="marker-highlight font-semibold text-ink">
            Your team gets time back for the human work
          </span>
          , and your jobseekers reach the job they deserve sooner.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <PrimaryCta href={BOOK_DEMO_URL} external>
            Book an intro
          </PrimaryCta>
          <a
            href="#how-it-works"
            className="inline-flex h-15 items-center justify-center rounded-full border border-foreground bg-background px-8 text-[1.0625rem] font-semibold leading-[1.2] text-foreground transition-colors hover:bg-muted"
          >
            See Tessa in action
          </a>
        </div>
        <div className="mt-12 w-full md:mt-16">
          <HeroPhones />
        </div>
      </div>
    </header>
  )
}
