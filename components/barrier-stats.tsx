import { Briefcase, MessagesSquare, Users } from 'lucide-react'

import { SectionHeader } from '@/components/section-header'

const stats = [
  {
    Icon: Briefcase,
    value: '78%',
    label: 'of our users got a job within 6 weeks.',
  },
  {
    Icon: Users,
    value: '628',
    label: 'jobseekers helped.',
  },
  {
    Icon: MessagesSquare,
    value: '1,342',
    label: 'successful interviews.',
  },
]

export function BarrierStats() {
  return (
    <section id="results" aria-labelledby="barrier-heading" className="bg-secondary">
      <div className="mx-auto flex w-full max-w-312 flex-col items-center gap-10 px-5 py-16 sm:px-6 md:gap-14 md:py-24">
        <SectionHeader
          id="barrier-heading"
          title={
            <>
              Your people have the talent.{' '}
              <span className="text-primary">The interview is the barrier.</span>
            </>
          }
          description="Interviews reward reading unspoken cues under pressure, not the skills the job actually needs."
        />

        <ul className="grid w-full gap-5 md:grid-cols-3">
          {stats.map(({ Icon, value, label }) => (
            <li key={value} className="surface-card flex flex-col gap-3.5 rounded-[2rem] px-6 py-7">
              <span className="flex size-14 items-center justify-center rounded-[1.125rem] border-[1.5px] border-card bg-secondary shadow-tile">
                <Icon aria-hidden="true" className="size-7 text-primary" />
              </span>
              <p className="font-heading text-[2rem] font-semibold leading-[1.2] text-ink">{value}</p>
              <p className="font-medium leading-[1.4] text-muted-foreground">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
