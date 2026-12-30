import { pendingContent } from '@/lib/pending-content'

const stories = [
  {
    quote:
      'I used to freeze on the first question. After two weeks with Tessa, I walked in calm and got the offer.',
    name: 'Aoife M.',
    role: 'Recent graduate',
  },
  {
    quote:
      'The feedback is kind and specific. I finally knew what to fix instead of guessing.',
    name: 'Daniel K.',
    role: 'Career changer',
  },
  {
    quote: 'No timers, no pressure. I could pause, breathe and try again until it felt right.',
    name: 'Priya S.',
    role: 'First-time job seeker',
  },
  {
    quote:
      'Tessa never rushes me. I practise at my own pace and my answers keep getting clearer.',
    name: 'Marcus T.',
    role: 'Software developer',
  },
]

export function LearnerStories() {
  if (!pendingContent.learnerStories) return null

  return (
    <section aria-labelledby="stories-heading" className="bg-secondary">
      <div className="flex flex-col gap-10 py-16 md:gap-14 md:py-24">
        <div className="flex flex-col items-center gap-4 px-5 text-center sm:px-6">
          <p className="rounded-full bg-muted px-3.5 py-1.5 text-[0.8125rem] font-semibold leading-[1.3] text-brand-deep">
            Stories
          </p>
          <h2
            id="stories-heading"
            className="font-heading text-3xl font-semibold leading-[1.2] text-ink text-balance md:text-[2.75rem]"
          >
            What learners say
          </h2>
          <p className="max-w-160 leading-[1.4] text-muted-foreground text-pretty">
            Real learners, real calm.
            {pendingContent.outcomeNumbers ? (
              <>
                {' '}
                Used by programmes to support <strong className="text-foreground">600+</strong>{' '}
                jobseekers
              </>
            ) : null}
          </p>
        </div>

        <ul className="mx-auto flex w-full max-w-312 snap-x gap-5 overflow-x-auto px-5 pb-4 sm:px-6 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {stories.map((story) => (
            <li key={story.name} className="w-72 shrink-0 snap-center lg:w-auto">
              <figure className="surface-card flex h-full flex-col gap-5 rounded-[2rem] p-6">
                <span
                  aria-hidden="true"
                  className="flex size-14 items-center justify-center rounded-full bg-brand-soft font-heading text-xl font-semibold text-primary"
                >
                  {story.name.charAt(0)}
                </span>
                <blockquote className="flex-1 font-medium leading-[1.4] text-ink text-pretty">
                  {`“${story.quote}”`}
                </blockquote>
                <figcaption className="flex items-center justify-between gap-3 text-sm leading-[1.4]">
                  <span className="font-semibold text-ink">{story.name}</span>
                  <span className="text-muted-foreground">{story.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
