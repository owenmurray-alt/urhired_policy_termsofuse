import type { ReactNode } from 'react'
import Image from 'next/image'

import {
  BreakdownCard,
  ReportSummaryCard,
  ScoreRing,
  StatusBar,
  SunriseGlow,
} from '@/components/phone-parts'
import { SectionHeader } from '@/components/section-header'

function UploadStage() {
  return (
    <div
      role="img"
      aria-label="Tessa app screen for reviewing a CV. The file my-cv.pdf is being analysed and gets a resume score of 86, strong."
      className="relative h-90 overflow-hidden rounded-[1rem] bg-card"
    >
      <div className="phone-screen absolute -left-20 top-7 h-[420px] w-[308px] overflow-hidden rounded-t-[1.75rem] border-[5px] border-ink shadow-float">
        <SunriseGlow size="size-[234px]" />
        <StatusBar />
        <p className="relative whitespace-nowrap pl-[5.5rem] pt-4 font-heading text-[1.375rem] leading-[1.2] text-foreground">
          Your CV Review
        </p>
      </div>

      <div className="absolute left-0 top-[150px] flex h-[150px] w-[240px] max-w-[72%] flex-col items-center gap-1.5 rounded-r-[1.4375rem] border-4 border-l-0 border-card bg-linear-to-b from-card to-muted pt-4 shadow-float">
        <span className="flex size-[49px] items-center justify-center rounded-full bg-brand-soft">
          <Image
            src="/figma/icon-feather-file-text.svg"
            alt=""
            width={23}
            height={23}
            className="size-[23px]"
          />
        </span>
        <span className="text-[0.72rem] font-semibold leading-[1.4] text-foreground">my-cv.pdf</span>
        <span className="text-[0.63rem] leading-[1.4] text-muted-foreground">
          240 KB · Tap to replace
        </span>
      </div>

      <span className="absolute right-4 top-[108px] flex h-[58px] -rotate-6 items-center justify-center rounded-full border-[6px] border-card bg-primary px-3 font-heading text-[1.375rem] leading-[1.2] text-primary-foreground shadow-tile">
        Analyzing
      </span>

      <div className="absolute bottom-7 right-0 flex w-[250px] max-w-[80%] items-center gap-3 rounded-l-[1.125rem] border-4 border-r-0 border-card bg-linear-to-b from-card to-muted px-3 py-2 shadow-float">
        <ScoreRing
          score={86}
          className="size-[46px] text-base text-success-foreground"
          progressClassName="stroke-success"
        />
        <span className="text-[0.855rem] font-semibold leading-[1.2] text-foreground">
          Resume score · Strong
        </span>
      </div>
    </div>
  )
}

function PractiseStage() {
  return (
    <div
      role="img"
      aria-label="Tessa asks: No rush. What's one thing you're proud of at work? The learner answers: I helped a teammate finish their first big project."
      className="relative flex h-90 items-end justify-center overflow-hidden rounded-[1rem] bg-card"
    >
      <Image
        src="/figma/tessa-coach.webp"
        alt=""
        width={640}
        height={960}
        className="h-[324px] w-[256px] object-cover object-top"
      />
      <div className="absolute inset-x-3 bottom-7 flex flex-col gap-3 text-sm font-medium leading-[1.4]">
        <p className="w-[218px] max-w-[85%] self-end rounded-[1.25rem] border-4 border-card bg-primary px-4 py-3.5 text-primary-foreground shadow-float">
          {"No rush. What's one thing you're proud of at work?"}
        </p>
        <p className="w-[218px] max-w-[85%] rounded-[1.25rem] border-4 border-card bg-secondary px-4 py-3.5 text-ink shadow-float">
          I helped a teammate finish their first big project.
        </p>
      </div>
    </div>
  )
}

function FeedbackStage() {
  return (
    <div
      role="img"
      aria-label="Tessa interview report with a score of 68 out of 100: clear answers that need more proof. Breakdown: clarity 78, structure 64, examples 55, confidence 72."
      className="relative h-90 overflow-hidden rounded-[1rem] bg-card"
    >
      <div className="phone-screen absolute left-1/2 top-7 h-[485px] w-[228px] -translate-x-1/2 overflow-hidden rounded-t-[1.25rem] border-[3.5px] border-ink shadow-float">
        <SunriseGlow size="size-[171px]" />
        <StatusBar compact />
      </div>

      <div className="absolute left-1/2 top-[96px] flex w-[300px] max-w-[calc(100%-1.5rem)] -translate-x-1/2 flex-col gap-5">
        <ReportSummaryCard />
        <BreakdownCard />
      </div>
    </div>
  )
}

const steps: { title: string; body: string; stage: ReactNode }[] = [
  {
    title: 'Add your CV or a job',
    body: 'Upload your CV or paste a job description. Tessa tailors everything to it.',
    stage: <UploadStage />,
  },
  {
    title: 'Practise out loud',
    body: 'Answer one question at a time. Pause, skip or repeat whenever you like.',
    stage: <PractiseStage />,
  },
  {
    title: 'Get calm feedback',
    body: 'See what went well and one clear thing to try next time.',
    stage: <FeedbackStage />,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="bg-background">
      <div className="mx-auto flex w-full max-w-312 flex-col gap-10 px-5 py-16 sm:px-6 md:gap-14 md:py-24">
        <SectionHeader
          id="how-it-works-heading"
          badge="How it works"
          title="How Tessa works"
          description="You set it up, your learners practise."
        />

        <ol className="grid gap-5 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="surface-card flex flex-col gap-3 rounded-[1.5rem] p-6">
              <span className="text-lg font-semibold leading-[1.2] text-muted-foreground">
                {String(index + 1).padStart(2, '0')}.
              </span>
              <h3 className="text-xl font-semibold leading-[1.2] text-ink">{step.title}</h3>
              <p className="flex-1 text-sm leading-[1.4] text-muted-foreground text-pretty">
                {step.body}
              </p>
              {step.stage}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
