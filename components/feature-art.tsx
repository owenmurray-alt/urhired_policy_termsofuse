import Image from 'next/image'
import { Accessibility, CalendarCheck, Check, Contrast, Lock, Volume2 } from 'lucide-react'

const audioBars = ['h-1.5', 'h-3', 'h-4', 'h-2.5', 'h-3.5', 'h-2']

export function CoachArt() {
  return (
    <div aria-hidden="true" className="relative h-52 overflow-hidden">
      <span className="absolute left-1/2 top-10 size-[26rem] -translate-x-1/2 rounded-full border border-brand-2/35" />
      <span className="absolute left-1/2 top-[5.5rem] size-[19rem] -translate-x-1/2 rounded-full border border-brand-2/35" />
      <span className="absolute left-1/2 top-[8.5rem] size-[12rem] -translate-x-1/2 rounded-full border border-brand-2/35" />
      <Image
        src="/figma/tessa-coach.webp"
        alt=""
        width={640}
        height={960}
        sizes="140px"
        className="absolute left-1/2 top-4 w-35 -translate-x-1/2"
      />
    </div>
  )
}

function CvSheet({ className }: { className: string }) {
  return (
    <div
      className={`absolute w-[200px] rounded-md border border-border bg-card p-3.5 shadow-float ${className}`}
    >
      <p className="text-[0.5625rem] font-bold leading-[1.3] text-ink">Alex Morgan</p>
      <p className="text-[0.4375rem] font-semibold leading-[1.4] text-foreground">
        Marketing manager
      </p>
      <p className="text-[0.375rem] leading-[1.5] text-muted-foreground">
        alex.morgan@email.com | +44 7700 900123 | London, UK
      </p>
      <p className="mt-2 border-b border-foreground pb-0.5 text-[0.4375rem] font-bold text-ink">
        Summary
      </p>
      <p className="mt-1 text-[0.375rem] leading-[1.5] text-muted-foreground">
        Marketing manager with 6 years of experience in B2B growth. Clear, data-led and calm under
        pressure.
      </p>
      <p className="mt-2 border-b border-foreground pb-0.5 text-[0.4375rem] font-bold text-ink">
        Experience
      </p>
      <p className="mt-1 text-[0.4375rem] font-semibold leading-[1.4] text-foreground">
        Senior Marketing Manager, Northwind | 2021 to Present
      </p>
      <p className="text-[0.375rem] leading-[1.5] text-muted-foreground">
        Grew qualified leads by 42% across paid and organic channels. Led a team of 5 and cut cost
        per lead by 18%.
      </p>
    </div>
  )
}

export function CvTemplatesArt() {
  return (
    <div aria-hidden="true" className="relative h-52 overflow-hidden">
      <CvSheet className="left-1/2 top-12 -translate-x-[95%] -rotate-8" />
      <CvSheet className="left-1/2 top-12 -translate-x-[5%] rotate-8" />
      <CvSheet className="left-1/2 top-5 z-10 -translate-x-1/2" />
    </div>
  )
}

export function AccessibilityArt() {
  return (
    <div aria-hidden="true" className="relative h-52 overflow-hidden">
      <div className="absolute left-1/2 top-14 w-[240px] -translate-x-1/2 -rotate-6 rounded-[1.25rem] border-2 border-brand-2/60 bg-card p-4 pb-12 shadow-float">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-glow-cherry" />
          <span className="size-2 rounded-full bg-success-soft" />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <span className="font-heading text-lg font-semibold leading-none text-foreground">Aa</span>
          <span className="relative h-1 flex-1 rounded-full bg-brand-soft">
            <span className="absolute inset-y-0 left-0 w-3/5 rounded-full bg-primary" />
            <span className="absolute left-3/5 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-card" />
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Volume2 className="size-4 text-primary" />
          <span className="flex flex-1 items-center gap-0.5">
            {audioBars.map((height, index) => (
              <span key={index} className={`w-0.5 rounded-full bg-primary ${height}`} />
            ))}
          </span>
          <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-primary shadow-tile">
            <Contrast className="size-4" />
          </span>
          <span className="flex h-8 items-center justify-center rounded-lg bg-primary px-2 text-[0.6875rem] font-bold text-primary-foreground">
            CC
          </span>
        </div>
        <span className="absolute -right-5 -top-7 flex size-14 items-center justify-center rounded-2xl border-2 border-brand-2/60 bg-card shadow-float">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Accessibility className="size-5" />
          </span>
        </span>
      </div>
    </div>
  )
}

export function PrivacyArt() {
  return (
    <div aria-hidden="true" className="relative h-52 overflow-hidden">
      <div className="absolute left-1/2 top-8 h-56 w-[260px] -translate-x-1/2">
        <span className="absolute left-0 top-12 h-40 w-32 -rotate-6 rounded-2xl bg-brand-2/45" />
        <span className="absolute left-5 top-14 h-40 w-32 -rotate-6 rounded-2xl border-2 border-card/70 bg-brand-2/60" />
        <span className="absolute right-3 top-0 flex h-36 w-32 rotate-6 flex-col gap-2 rounded-2xl bg-card p-3 shadow-float">
          <span className="flex items-center gap-2">
            <span className="size-7 rounded-full bg-brand-soft" />
            <span className="flex flex-1 flex-col gap-1">
              <span className="h-1.5 rounded-full bg-brand-soft" />
              <span className="h-1.5 w-2/3 rounded-full bg-muted" />
            </span>
          </span>
          <span className="h-1.5 rounded-full bg-muted" />
          <span className="h-1.5 w-4/5 rounded-full bg-muted" />
        </span>
        <span className="absolute right-0 top-2 flex size-12 rotate-6 items-center justify-center rounded-xl border-2 border-card bg-success text-background shadow-float">
          <Check className="size-6" />
        </span>
        <span className="absolute left-16 top-[4.5rem] flex size-28 items-center justify-center rounded-[1.75rem] border-4 border-card bg-primary text-primary-foreground shadow-float">
          <Lock className="size-12" />
        </span>
      </div>
    </div>
  )
}

const calendarDays = Array.from({ length: 11 }, (_, index) => index)

export function CalendarArt() {
  return (
    <div
      aria-hidden="true"
      className="flex h-52 w-full max-w-80 shrink-0 items-center justify-center rounded-[2.5rem] border-[1.5px] border-card bg-linear-to-b from-muted to-brand-soft shadow-float"
    >
      <div className="relative w-40 -rotate-6 rounded-3xl bg-card px-3 pb-3 shadow-float">
        <div className="-mx-3 flex h-9 justify-center gap-12 rounded-t-3xl bg-brand-2">
          <span className="-mt-3 h-6 w-2.5 rounded-full border-2 border-card bg-primary" />
          <span className="-mt-3 h-6 w-2.5 rounded-full border-2 border-card bg-primary" />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {calendarDays.map((day) => (
            <span
              key={day}
              className={`h-6 rounded-md ${day === 5 ? 'bg-primary' : 'bg-brand-soft'}`}
            />
          ))}
        </div>
        <span className="absolute -bottom-4 -right-6 flex size-14 rotate-6 items-center justify-center rounded-2xl border-2 border-card bg-brand-soft text-primary shadow-float">
          <CalendarCheck className="size-7" />
        </span>
      </div>
    </div>
  )
}
