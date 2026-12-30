import { Briefcase, GraduationCap, Heart } from 'lucide-react'

import { SectionHeader } from '@/components/section-header'

const audiences = [
  {
    Icon: GraduationCap,
    label: 'Universities and colleges',
    title: 'Scalable interview practice',
    body: 'Complements careers workshops, so every learner practises and you get useful outcomes data.',
  },
  {
    Icon: Briefcase,
    label: 'Workforce programmes',
    title: 'Job-ready support',
    body: 'Works alongside case management, so anxious first-time interviewees can practise outside session hours.',
  },
  {
    Icon: Heart,
    label: 'Foundations and charities',
    title: 'Support that fits you',
    body: 'Fits the pathways you already run, suits every confidence level, and needs no extra staff hours to deliver.',
  },
]

export function WhoWeWorkWith() {
  return (
    <section id="who" aria-labelledby="who-heading" className="bg-background">
      <div className="mx-auto flex w-full max-w-312 flex-col gap-10 px-5 py-16 sm:px-6 md:gap-14 md:py-24">
        <SectionHeader id="who-heading" title="Who we work with" />

        <ul className="grid gap-5 md:grid-cols-3">
          {audiences.map(({ Icon, label, title, body }) => (
            <li key={label} className="surface-card flex flex-col gap-3 rounded-[2rem] px-6 py-7">
              <span className="flex size-14 items-center justify-center rounded-[1.125rem] border-[1.5px] border-card bg-secondary shadow-tile">
                <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.5} />
              </span>
              <p className="mt-1 text-[0.8125rem] font-semibold leading-[1.3] text-primary">
                {label}
              </p>
              <h3 className="font-heading text-2xl font-semibold leading-[1.2] text-ink">{title}</h3>
              <p className="text-sm leading-[1.4] text-muted-foreground text-pretty">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
