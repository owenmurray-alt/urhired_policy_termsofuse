import Image from 'next/image'

import { pendingContent } from '@/lib/pending-content'

const outcomes = [
  { value: '78%', label: 'of our users got a job within 6 weeks' },
  { value: '628', label: 'jobseekers helped' },
  { value: '1,342', label: 'successful interviews' },
]

function ConfidenceChart() {
  return (
    <figure className="flex flex-col gap-4 self-start rounded-[2rem] border border-border bg-card p-7 shadow-float">
      <figcaption className="font-medium leading-[1.4] text-primary">Interview confidence</figcaption>
      <div className="relative">
        <svg
          viewBox="0 0 560 380"
          role="img"
          aria-label="Illustrative chart: interview confidence rises steeply by week 2 with Tessa and stays close to flat without Tessa."
          className="w-full"
        >
          <path
            d="M4 372 C 110 366, 150 312, 240 296 S 372 280, 410 196 S 462 116, 508 108"
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            className="stroke-primary"
          />
          <path
            d="M4 372 C 96 368, 150 334, 230 326 S 420 320, 508 300"
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            className="stroke-destructive"
          />
          <circle cx="508" cy="108" r="11" strokeWidth="4" className="fill-primary stroke-card" />
          <circle cx="508" cy="300" r="11" strokeWidth="4" className="fill-destructive stroke-card" />
        </svg>
        <span className="absolute right-0 top-[4%] rounded-full bg-primary px-5 py-2.5 font-medium leading-[1.2] text-primary-foreground">
          With Tessa
        </span>
        <span className="absolute right-0 top-[54%] rounded-full bg-destructive px-5 py-2.5 font-medium leading-[1.2] text-primary-foreground">
          Without Tessa
        </span>
      </div>
      <div className="flex justify-between leading-[1.4] text-primary">
        <span>Now</span>
        <span>Week 2</span>
      </div>
    </figure>
  )
}

function BackedBy() {
  return (
    <p className="flex shrink-0 items-center gap-4">
      <span className="text-sm leading-[1.4] text-muted-foreground">Backed by</span>
      <Image
        src="/assets/enterprise-ireland.png"
        alt="Enterprise Ireland"
        width={368}
        height={152}
        className="h-12 w-auto rounded-lg object-contain"
      />
    </p>
  )
}

export function Impact() {
  const showNumbers = pendingContent.outcomeNumbers
  const showChart = pendingContent.confidenceChart
  const isExpanded = showNumbers || showChart

  return (
    <section id="results" aria-labelledby="impact-heading" className="bg-background">
      <div
        className={`mx-auto grid w-full max-w-312 gap-10 px-5 py-16 sm:px-6 md:py-24 ${
          showChart ? 'lg:grid-cols-[1fr_1.1fr] lg:gap-16' : ''
        }`}
      >
        <div
          className={`flex flex-col gap-8 ${
            isExpanded ? '' : 'md:flex-row md:items-end md:justify-between'
          }`}
        >
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold leading-[1.4] text-primary">{"Tessa's impact"}</p>
            <h2
              id="impact-heading"
              className={`font-heading text-3xl font-semibold leading-[1.2] text-ink text-balance md:text-[2.75rem] ${
                isExpanded ? 'max-w-140' : ''
              }`}
            >
              From practice to a job offer.
            </h2>
            {showNumbers ? (
              <p className="max-w-140 leading-[1.4] text-muted-foreground text-pretty">
                628 jobseekers have prepared with Tessa, going on to 1,342 successful interviews.
                Within 6 weeks, 78% of our users have got a job.
              </p>
            ) : null}
          </div>

          {showNumbers ? (
            <ul className="flex flex-col divide-y divide-border border-y border-border">
              {outcomes.map((outcome) => (
                <li key={outcome.value} className="flex items-center gap-5 py-5">
                  <span className="font-heading text-[2.75rem] font-semibold leading-[1.2] text-primary">
                    {outcome.value}
                  </span>
                  <span className="leading-[1.4] text-muted-foreground">{outcome.label}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <BackedBy />
        </div>

        {showChart ? <ConfidenceChart /> : null}
      </div>
    </section>
  )
}
