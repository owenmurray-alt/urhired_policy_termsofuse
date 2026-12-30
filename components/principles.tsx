import { Check, Clock, Lock, MessageCircle, Shield, Volume2 } from 'lucide-react'

const principles = [
  { Icon: Clock, title: 'Go at your pace', body: 'No timers, no pressure to rush.' },
  { Icon: Shield, title: 'No pressure', body: 'Skip, pause or repeat any question.' },
  { Icon: MessageCircle, title: 'Calm feedback', body: 'Kind, specific, never harsh.' },
  { Icon: Check, title: 'Clear steps', body: 'One thing to do at a time.' },
  { Icon: Volume2, title: 'Audio first', body: 'Speak your answers, read less.' },
  { Icon: Lock, title: 'Private and safe', body: 'Your data stays yours, never sold.' },
]

export function Principles() {
  return (
    <section aria-labelledby="principles-heading" className="bg-night text-ink-foreground">
      <div className="mx-auto flex w-full max-w-312 flex-col gap-10 px-5 py-16 sm:px-6 md:gap-14 md:py-24">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="rounded-full bg-night-card px-3.5 py-1.5 text-[0.8125rem] font-semibold leading-[1.3]">
            Our approach
          </p>
          <h2
            id="principles-heading"
            className="font-heading text-3xl font-semibold leading-[1.2] text-balance md:text-[2.75rem]"
          >
            Built around how <span className="text-brand-soft">your brain</span> works
          </h2>
          <p className="leading-[1.4] text-brand-soft">Five principles shape every screen.</p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {principles.map(({ Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3 rounded-[1.5rem] bg-night-card p-6">
              <span className="flex size-14 items-center justify-center rounded-[1.125rem] border-[1.5px] border-primary bg-brand-deep">
                <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
              </span>
              <h3 className="mt-1 text-xl font-semibold leading-[1.2]">{title}</h3>
              <p className="text-sm leading-[1.4] text-brand-soft">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
