import type { ReactNode } from 'react'

import {
  AccessibilityArt,
  CoachArt,
  CvTemplatesArt,
  PrivacyArt,
} from '@/components/feature-art'
import { PrimaryCta } from '@/components/primary-cta'
import { SectionHeader } from '@/components/section-header'
import { pendingContent } from '@/lib/pending-content'

function FeatureTile({ title, body, art }: { title: string; body: string; art: ReactNode }) {
  return (
    <li className="surface-card flex flex-col gap-4 overflow-hidden rounded-[2rem]">
      <div className="flex flex-col gap-2 px-6 pt-7">
        <h3 className="font-heading text-2xl font-semibold leading-[1.2] text-ink">{title}</h3>
        <p className="text-sm leading-[1.4] text-muted-foreground text-pretty">{body}</p>
      </div>
      <div className="mt-auto">{art}</div>
    </li>
  )
}

function ScallopTile({ lobes, children }: { lobes: number; children: ReactNode }) {
  return (
    <li className="relative flex min-h-80 items-center justify-center">
      <span aria-hidden="true" className="absolute inset-0 flex">
        {Array.from({ length: lobes }, (_, index) => (
          <span key={index} className="flex-1 rounded-full bg-brand-soft" />
        ))}
      </span>
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">{children}</div>
    </li>
  )
}

function ReachTile() {
  return (
    <ScallopTile lobes={3}>
      <p className="flex flex-col items-center gap-1">
        <span className="text-sm font-medium leading-[1.4] text-ink">Job seekers helped</span>
        <span className="font-heading text-5xl font-semibold leading-[1.2] text-ink">600+</span>
      </p>
      <p className="flex flex-col items-center gap-1">
        <span className="text-sm font-medium leading-[1.4] text-ink">Successful interviews</span>
        <span className="font-heading text-5xl font-semibold leading-[1.2] text-ink">1,300+</span>
      </p>
    </ScallopTile>
  )
}

function HiredGaugeTile() {
  return (
    <ScallopTile lobes={4}>
      <span className="relative flex w-48 items-end justify-center">
        <svg viewBox="0 0 200 116" aria-hidden="true" className="w-full">
          <path
            d="M 22 104 A 78 78 0 0 1 178 104"
            fill="none"
            strokeWidth="24"
            strokeLinecap="round"
            className="stroke-brand-2/50"
          />
          <path
            d="M 22 104 A 78 78 0 0 1 178 104"
            fill="none"
            strokeWidth="24"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="78 100"
            className="stroke-brand-deep"
          />
        </svg>
        <span className="absolute bottom-1 font-heading text-4xl font-semibold leading-none text-brand-deep">
          78%
        </span>
      </span>
      <p className="text-sm font-medium leading-[1.4] text-ink">
        of our users got a job within 6 weeks
      </p>
    </ScallopTile>
  )
}

export function ProgrammeFeatures() {
  const showNumbers = pendingContent.outcomeNumbers

  return (
    <section aria-labelledby="features-heading" className="bg-secondary">
      <div className="mx-auto flex w-full max-w-312 flex-col items-center gap-10 px-5 py-16 sm:px-6 md:gap-14 md:py-24">
        <SectionHeader
          id="features-heading"
          badge="Our speciality"
          title="What your programme gets"
          description="Everything learners need to prepare, and everything you need to see it working."
        />

        <ul className={`grid w-full gap-5 md:grid-cols-2 ${showNumbers ? 'lg:grid-cols-3' : ''}`}>
          <FeatureTile
            title="Practise with a calm coach"
            body="Tessa asks, listens and guides you at your own pace, with no judgement."
            art={<CoachArt />}
          />
          {showNumbers ? <ReachTile /> : null}
          <FeatureTile
            title="ATS-proof CV templates"
            body="Pick a template and theme that hiring systems can read with ease."
            art={<CvTemplatesArt />}
          />
          <FeatureTile
            title="Accessibility enhanced"
            body="Listen instead of reading, and use captions to make every interaction more comfortable."
            art={<AccessibilityArt />}
          />
          <FeatureTile
            title="Privacy and Calm Support"
            body="Candidate information stays private while Tessa guides you through every practice session at your own pace."
            art={<PrivacyArt />}
          />
          {showNumbers ? <HiredGaugeTile /> : null}
        </ul>

        <PrimaryCta href="/#get-the-app">Try for free</PrimaryCta>
      </div>
    </section>
  )
}
