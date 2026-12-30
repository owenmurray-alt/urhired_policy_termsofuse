import Image from 'next/image'

import { SectionHeader } from '@/components/section-header'

const stats = [
  {
    icon: '/figma/icon-feather-infinity.svg',
    value: '15–20%',
    label: 'of people are estimated to be neurodivergent.',
  },
  {
    icon: '/figma/icon-feather-briefcase.svg',
    value: '3 in 10',
    label: 'working-age autistic people are in employment.',
  },
  {
    icon: '/figma/icon-feather-user.svg',
    value: '50%',
    label: 'of managers would be uncomfortable hiring or managing a neurodivergent person.',
  },
]

export function BarrierStats() {
  return (
    <section aria-labelledby="barrier-heading" className="bg-secondary">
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
          {stats.map((stat) => (
            <li
              key={stat.value}
              className="surface-card flex flex-col gap-3.5 rounded-[2rem] px-6 py-7"
            >
              <span className="flex size-14 items-center justify-center rounded-[1.125rem] border-[1.5px] border-card bg-secondary shadow-tile">
                <Image src={stat.icon} alt="" width={28} height={28} className="size-7" />
              </span>
              <p className="font-heading text-[2rem] font-semibold leading-[1.2] text-ink">
                {stat.value}
              </p>
              <p className="font-medium leading-[1.4] text-muted-foreground">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
