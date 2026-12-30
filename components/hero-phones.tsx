import type { ReactNode } from 'react'
import Image from 'next/image'
import { Check, Flame } from 'lucide-react'

import {
  GreetingRow,
  ScoreRing,
  StatusBar,
  SunriseGlow,
  breakdown,
} from '@/components/phone-parts'

const waveform = [4, 7, 10, 16, 22, 30, 38, 30, 40, 34, 26, 36, 28, 20, 14, 18, 11, 7, 9, 5]

const wentWell = ['Clear, calm opening', 'Stayed on topic', 'Steady pace']

const week = [
  { day: 'M', date: '7', done: true },
  { day: 'T', date: '8', done: true },
  { day: 'W', date: '9', done: true },
  { day: 'T', date: '10', done: false },
  { day: 'F', date: '11', done: false },
  { day: 'S', date: '12', done: false },
  { day: 'S', date: '13', done: false },
]

const streakStats = [
  { value: '22', label: 'Days' },
  { value: '18', label: 'Interviews' },
  { value: '68', label: 'Avg score' },
  { value: '231', label: 'Minutes' },
]

const miniCard = 'rounded-xl border border-card bg-card/80 p-2.5 shadow-tile'
const miniLabel = 'text-[0.4375rem] font-semibold leading-[1.3] text-muted-foreground'

function PhoneShell({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div
      className={`phone-screen absolute overflow-hidden rounded-t-[2.25rem] border-[5px] border-b-0 border-ink shadow-float ${className}`}
    >
      {children}
    </div>
  )
}

function ReportPhone() {
  return (
    <PhoneShell className="left-0 top-[59px] h-[400px] w-[230px]">
      <SunriseGlow size="size-[171px]" />
      <StatusBar compact />
      <p className="relative px-3 pt-2 font-heading text-[0.9375rem] font-semibold leading-[1.2] text-foreground">
        Your interview report
      </p>
      <div className="relative flex flex-col gap-2 px-2.5 pt-2.5">
        <div className={`${miniCard} flex items-center gap-2.5`}>
          <ScoreRing
            score={68}
            className="size-10 text-xs text-foreground"
            progressClassName="stroke-brand-2"
          />
          <span className="flex flex-col gap-0.5">
            <span className="text-[0.625rem] font-semibold leading-[1.2] text-foreground">
              Good start
            </span>
            <span className="text-[0.4375rem] leading-[1.4] text-muted-foreground">
              Out of 100. Clear answers that need more proof.
            </span>
          </span>
        </div>

        <div className={`${miniCard} flex flex-col gap-2`}>
          <span className={miniLabel}>Breakdown</span>
          {breakdown.map((metric) => (
            <span key={metric.label} className="flex items-center gap-2">
              <span className="w-14 shrink-0 text-[0.5rem] font-medium text-foreground">
                {metric.label}
              </span>
              <span className="flex h-1 flex-1 rounded-full bg-muted">
                <span className={`rounded-full bg-brand-2 ${metric.fill}`} />
              </span>
              <span className="text-[0.5rem] font-bold text-foreground tabular-nums">
                {metric.score}
              </span>
            </span>
          ))}
        </div>

        <div className={`${miniCard} flex flex-col gap-2`}>
          <span className={miniLabel}>What went well</span>
          {wentWell.map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-[0.5rem] text-foreground">
              <Check className="size-2.5" />
              {item}
            </span>
          ))}
        </div>

        <div className={`${miniCard} flex flex-col gap-2`}>
          <span className={miniLabel}>Needs improvement</span>
        </div>
      </div>
    </PhoneShell>
  )
}

function PractisePhone() {
  return (
    <PhoneShell className="left-1/2 top-0 z-10 h-[460px] w-[274px] -translate-x-1/2">
      <SunriseGlow size="size-[210px]" />
      <StatusBar />
      <GreetingRow title="Hello, Alex" className="px-3.5 pt-1.5" />
      <p className="relative mx-auto mt-4 w-fit rounded-full bg-card/80 px-2.5 py-1 text-[0.5625rem] font-semibold leading-[1.3] text-primary">
        Question 2 of 5
      </p>
      <div className="relative mx-auto mt-3 h-[104px] w-[120px] overflow-hidden">
        <Image
          src="/figma/tessa-coach.webp"
          alt=""
          width={640}
          height={960}
          priority
          sizes="120px"
          className="w-full"
        />
      </div>
      <div className="relative mt-3 flex h-10 items-center justify-center gap-[3px]">
        {waveform.map((height, index) => (
          <span key={index} className="w-[3px] rounded-full bg-brand-2" style={{ height }} />
        ))}
      </div>
      <div className="relative flex flex-col gap-2.5 px-3.5 pt-3 text-[0.625rem] font-medium leading-[1.4] text-foreground">
        <p className="mr-12 rounded-2xl rounded-bl-md bg-card p-2.5 shadow-tile">
          <span className="block text-[0.5rem] font-semibold text-primary">Tessa</span>
          Tell me about a time you helped a teammate.
        </p>
        <p className="ml-18 rounded-2xl rounded-br-md bg-muted p-2.5 shadow-tile">
          I helped a teammate finish their first big project. I shared my notes, then we planned
          the next steps together.
        </p>
      </div>
    </PhoneShell>
  )
}

function StreakPhone() {
  return (
    <PhoneShell className="right-0 top-[59px] h-[400px] w-[230px]">
      <SunriseGlow size="size-[171px]" />
      <StatusBar compact />
      <GreetingRow title="Your streak" className="pl-8 pr-3 pt-1.5" />
      <div className="relative flex flex-col items-center pt-3">
        <span className="flex size-14 items-center justify-center rounded-full bg-card shadow-float">
          <Flame className="size-6 fill-brand-soft text-brand-2" />
        </span>
        <span className="mt-1.5 font-heading text-xl font-bold leading-[1.2] text-foreground">2</span>
        <span className="text-[0.625rem] font-semibold leading-[1.3] text-foreground">
          Day streak
        </span>
        <span className="text-[0.4375rem] leading-[1.4] text-muted-foreground">
          {"You're doing really great, Alex!"}
        </span>
      </div>
      <div className="relative mt-3 flex justify-between pl-8 pr-4">
        {week.map((entry) => (
          <span key={entry.date} className="flex flex-col items-center gap-1.5">
            <span className="text-[0.375rem] font-medium text-muted-foreground">{entry.day}</span>
            {entry.done ? (
              <Flame className="size-2.5 fill-brand-soft text-brand-2" />
            ) : (
              <span className="text-[0.4375rem] leading-[1.45] text-muted-foreground">
                {entry.date}
              </span>
            )}
          </span>
        ))}
      </div>
      <div className="relative flex flex-col gap-2 pl-7 pr-2.5 pt-4">
        <div className={`${miniCard} flex flex-col gap-2`}>
          <span className={miniLabel}>Your stats</span>
          <span className="flex justify-between">
            {streakStats.map((stat) => (
              <span key={stat.label} className="flex flex-col">
                <span className="text-[0.625rem] font-bold leading-[1.2] text-foreground tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[0.375rem] leading-[1.4] text-muted-foreground">
                  {stat.label}
                </span>
              </span>
            ))}
          </span>
        </div>
        <span className={miniLabel}>Recent interviews</span>
        <div className={`${miniCard} h-12`} />
      </div>
    </PhoneShell>
  )
}

export function HeroPhones() {
  return (
    <div
      role="img"
      aria-label="Three Tessa app screens: an interview report with a score of 68 out of 100, a practice session where Tessa asks about a time you helped a teammate, and a practice streak tracker."
      className="relative h-[210px] w-full overflow-hidden min-[26rem]:h-[252px] sm:h-[336px] lg:h-[420px]"
    >
      <div className="absolute left-1/2 top-0 h-[420px] w-[684px] origin-top -translate-x-1/2 scale-50 min-[26rem]:scale-[0.6] sm:scale-[0.8] lg:scale-100">
        <ReportPhone />
        <PractisePhone />
        <StreakPhone />
      </div>
    </div>
  )
}
