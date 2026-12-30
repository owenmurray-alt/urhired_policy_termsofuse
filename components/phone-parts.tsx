import Image from 'next/image'
import { Star, User } from 'lucide-react'

export const breakdown = [
  { label: 'Clarity', score: 78, fill: 'w-[69%]' },
  { label: 'Structure', score: 64, fill: 'w-[57%]' },
  { label: 'Examples', score: 55, fill: 'w-[49%]' },
  { label: 'Confidence', score: 72, fill: 'w-[63%]' },
]

export function StatusBar({ compact = false }: { compact?: boolean }) {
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

export function ScoreRing({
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

export function SunriseGlow({ size }: { size: string }) {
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

export function GreetingRow({ title, className = '' }: { title: string; className?: string }) {
  return (
    <div className={`relative flex items-center justify-between gap-2 ${className}`}>
      <span className="font-heading text-[0.9375rem] font-semibold leading-[1.2] text-foreground">
        {title}
      </span>
      <span className="flex shrink-0 items-center gap-1.5">
        <span className="flex size-6 items-center justify-center rounded-full bg-card shadow-tile">
          <User className="size-3 text-foreground" />
        </span>
        <span className="flex h-6 items-center gap-1 rounded-full bg-foreground px-2 text-[0.5625rem] font-semibold text-background">
          <Star className="size-2.5" />
          Pro
        </span>
      </span>
    </div>
  )
}

export function ReportSummaryCard() {
  return (
    <div className="flex items-center gap-4 rounded-[1.5rem] border border-muted bg-linear-to-b from-card to-muted p-4 shadow-float">
      <ScoreRing
        score={68}
        className="size-18 text-2xl text-foreground"
        progressClassName="stroke-brand-2"
      />
      <span className="flex flex-col gap-1">
        <span className="text-lg font-semibold leading-[1.2] text-foreground">Interview report</span>
        <span className="text-sm leading-[1.4] text-muted-foreground">
          Out of 100. Clear answers that need more proof.
        </span>
      </span>
    </div>
  )
}

export function BreakdownCard() {
  return (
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
  )
}
