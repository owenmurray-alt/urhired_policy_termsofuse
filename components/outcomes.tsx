import { ImpactTracker } from '@/components/impact-tracker'
import { StoreLinks } from '@/components/store-links'

export function Outcomes() {
  return (
    <section id="results" aria-labelledby="results-heading" className="bg-background">
      <div className="mx-auto flex w-full max-w-312 flex-col gap-10 px-6 py-16 md:py-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Tessa changing lives
          </p>
          <h2
            id="results-heading"
            className="font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-4xl"
          >
            From practice to a job offer.
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            628 jobseekers have prepared with Tessa, going on to 1,342 successful interviews.
            Within 6 weeks, 78% of our users have got a job.
          </p>
        </div>

        <ImpactTracker />
        <StoreLinks />
      </div>
    </section>
  )
}
