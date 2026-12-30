import type { ReactNode } from 'react'
import Image from 'next/image'

import { SectionHeader } from '@/components/section-header'

const breakdown = [
  { label: 'Clarity', score: 78, fill: 'w-[69%]' },
  { label: 'Structure', score: 64, fill: 'w-[57%]' },
  { label: 'Examples', score: 55, fill: 'w-[49%]' },
  { label: 'Confidence', score: 72, fill: 'w-[63%]' },
]

function StatusBar({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-between font-semibold text-ink ${
        compact ? 'h-[31px] px-5 text-[0.625rem]' : 'h-[42px] px-7 text-[0.8125rem]'
      }`}
    >
      <span>9:41</span>
      <span className={`flex items-center ${compact ? 'gap-1' : 'gap-1.5'}`}>
        <Image
          src="/figma/cellular-connection.svg"
          alt=""
          width={15}
          height={10}
          className={compact ? 'h-[7px] w-auto' : 'h-2.5 w-auto'}
        />
        <Image
          src="/figma/wifi.svg"
          alt=""
          width={13}
          height={10}
          className={compact ? 'h-[7px] w-auto' : 'h-2.5 w-auto'}
        />
        <Image
          src="/figma/battery.svg"
          alt=""
          width={21}
          height={10}
          className={compact ? 'h-[7px] w-auto' : 'h-2.5 w-auto'}
        />
      </span>
    </div>
  )
}

function ScoreRing({
  score,
  className,
  progressClassName,
}: {
  score: number
  className: string
  progressClassName: string
}) {
  return (
    <span className={`relative flex shrink-0 items-center justify-center ${className}`}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90">
        <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="4" className="stroke-muted" />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${score} 100`}
          className={progressClassName}
        />
      </svg>
      <span className="relative font-heading font-bold">{score}</span>
    </span>
  )
}

function SunriseGlow({ size }: { size: string }) {
  return (
    <>
      <span
        className={`absolute -right-1/4 -top-[8%] rounded-full bg-glow-amber opacity-55 blur-[70px] ${size}`}
      />
      <span
        className={`absolute -left-1/4 -top-[10%] rounded-full bg-glow-cherry opacity-[0.38] blur-[70px] ${size}`}
      />
    </>
  )
}

function UploadStage() {
  return (
    <div
      role="img"
      aria-label="Tessa app screen for uploading a CV. The file my-cv.pdf is being analysed and gets a resume score of 86, strong."
      className="relative h-90 overflow-hidden rounded-[1rem] bg-card"
    >
      <div className="phone-screen absolute left-1/2 top-6 h-[665px] w-[307px] max-w-[92%] -translate-x-1/2 overflow-hidden rounded-t-[1.75rem] border-[5px] border-ink shadow-float">
        <SunriseGlow size="size-[234px]" />
        <StatusBar />
        <p className="relative whitespace-nowrap px-5 pt-3 font-heading text-lg leading-[1.2] text-foreground min-[26rem]:px-6 min-[26rem]:text-[1.375rem]">
          Upload Your CV Review
        </p>
      </div>

      <div className="absolute left-1/2 top-[124px] w-[280px] max-w-[84%] -translate-x-1/2">
        <div className="flex h-[166px] flex-col items-center justify-center gap-2 rounded-[1.4375rem] border-4 border-card bg-linear-to-b from-card to-muted shadow-float">
          <span className="flex size-[49px] items-center justify-center rounded-full bg-brand-soft">
            <Image
              src="/figma/icon-feather-file-text.svg"
              alt=""
              width={23}
              height={23}
              className="size-[23px]"
            />
          </span>
          <span className="text-[0.72rem] font-semibold leading-[1.4] text-foreground">
            my-cv.pdf
          </span>
          <span className="text-[0.63rem] leading-[1.4] text-muted-foreground">
            240 KB · Tap to replace
          </span>
        </div>
        <span className="absolute -right-3 -top-3 flex h-[63px] items-center justify-center rounded-full border-[6px] border-card bg-primary px-3 font-heading text-[1.375rem] leading-[1.2] text-primary-foreground shadow-tile">
          Analyzing
        </span>
      </div>

      <div className="absolute left-1/2 top-[270px] flex w-[257px] max-w-[84%] -translate-x-1/2 items-center gap-3 rounded-[1.125rem] border-4 border-card bg-linear-to-b from-card to-muted p-3 shadow-float">
        <ScoreRing
          score={86}
          className="size-[55px] text-[1.14rem] text-success-foreground"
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
      <p className="absolute left-3 top-[148px] w-[222px] rounded-[1.25rem] rounded-br-md border-4 border-card bg-primary px-4 py-3.5 text-sm font-medium leading-[1.4] text-primary-foreground shadow-float">
        {"No rush. What's one thing you're proud of at work?"}
      </p>
      <p className="absolute bottom-5 right-3 w-[222px] rounded-[1.25rem] rounded-bl-md border-4 border-card bg-secondary px-4 py-3.5 text-sm font-medium leading-[1.4] text-ink shadow-float">
        I helped a teammate finish their first big project.
      </p>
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
      <div className="phone-screen absolute left-1/2 top-2 h-[485px] w-[224px] -translate-x-1/2 overflow-hidden rounded-t-[1.25rem] border-[3.5px] border-ink shadow-float">
        <SunriseGlow size="size-[171px]" />
        <StatusBar compact />
      </div>

      <div className="absolute bottom-1 left-1/2 flex w-[300px] max-w-[calc(100%-1.5rem)] -translate-x-1/2 flex-col gap-5">
        <div className="flex items-center gap-4 rounded-[1.5rem] border border-muted bg-linear-to-b from-card to-muted p-4 shadow-float">
          <ScoreRing
            score={68}
            className="size-18 text-2xl text-foreground"
            progressClassName="stroke-brand-2"
          />
          <span className="flex flex-col gap-1">
            <span className="text-lg font-semibold leading-[1.2] text-foreground">
              Interview report
            </span>
            <span className="text-sm leading-[1.4] text-muted-foreground">
              Out of 100. Clear answers that need more proof.
            </span>
          </span>
        </div>

        <div className="flex flex-col gap-3.5 rounded-[1.5rem] border border-muted bg-linear-to-b from-card to-muted p-4 shadow-float">
          <span className="text-[0.8125rem] font-semibold leading-[1.3] text-muted-foreground">
            Breakdown
          </span>
          {breakdown.map((metric) => (
            <span key={metric.label} className="flex items-center gap-3">
              <span className="w-22 shrink-0 text-sm font-medium leading-[1.4] text-foreground">
                {metric.label}
              </span>
              <span className="flex h-2 flex-1 rounded-full bg-muted">
                <span className={`rounded-full bg-brand-2 ${metric.fill}`} />
              </span>
              <span className="text-sm font-bold leading-[1.4] text-foreground tabular-nums">
                {metric.score}
              </span>
            </span>
          ))}
        </div>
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
