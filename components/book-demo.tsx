import { CalendarArt } from '@/components/feature-art'
import { PrimaryCta } from '@/components/primary-cta'
import { BOOK_DEMO_URL } from '@/lib/site-links'

export function BookDemo() {
  return (
    <section id="book" aria-labelledby="book-heading" className="bg-secondary">
      <div className="mx-auto w-full max-w-312 px-5 pb-8 pt-16 sm:px-6 md:pb-12 md:pt-24">
        <div className="flex flex-col-reverse items-center gap-8 rounded-[2rem] bg-muted px-6 py-10 text-center md:flex-row md:justify-between md:p-16 md:text-left">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <p className="text-sm font-semibold leading-[1.4] text-primary">For organisations</p>
            <h2
              id="book-heading"
              className="font-heading text-[2rem] font-semibold leading-[1.2] text-ink"
            >
              Book an intro
            </h2>
            <p className="text-sm leading-[1.4] text-muted-foreground text-pretty">
              Talk to Tessa. See how Tessa fits your programme.
            </p>
            <PrimaryCta href={BOOK_DEMO_URL} external className="mt-3">
              Book an intro
            </PrimaryCta>
          </div>
          <CalendarArt />
        </div>
      </div>
    </section>
  )
}
