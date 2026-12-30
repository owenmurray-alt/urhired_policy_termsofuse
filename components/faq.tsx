import Link from 'next/link'
import { Minus, Plus } from 'lucide-react'

const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {
    question: 'How long does roll out take?',
    answer:
      'Most programmes are live within days. Share one access code and learners can join straight away.',
  },
  {
    question: 'How is learner data handled?',
    answer:
      'URHired is based in Dublin and operates under the GDPR. We never sell data and never share it for advertising. Our processors are bound by written data processing agreements and do not train their models on participant data. Any transfers outside the EU rely on the EU-US Data Privacy Framework, with encryption in transit. Participants can delete their account in the app at any time, and their data is deleted straight away.',
    link: { href: '/privacy-policy', label: 'Read our Privacy Policy' },
  },
  {
    question: 'What do we store?',
    answer:
      'Each learner’s CV, practice answers and progress, saved so they can read them back and see what is getting better.',
  },
  {
    question: 'Is learner data kept safe?',
    answer:
      'Encrypted and never sold. Learners can delete their data whenever they want. URHired Limited is the data controller.',
  },
  {
    question: 'How is Tessa priced?',
    answer:
      'Every learner gets a personal interview coach, ready whenever they want to practise, with no extra staff hours from your team. We shape a plan around your programme and the number of learners. Book an intro and see what Tessa could do for them.',
  },
  {
    question: 'Is Tessa suitable for neurodivergent learners?',
    answer:
      'Tessa was designed for neurodivergent, anxious and first-time interviewees, and for participants at every reading and confidence level. People practise privately, at their own pace and as often as they like, with clear and specific feedback after each session. If anyone in your cohort has particular access needs, tell us during the demo call and we will work through them with you.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="mx-auto grid w-full max-w-312 gap-10 px-5 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div className="flex flex-col items-start gap-4">
          <p className="rounded-full bg-muted px-3.5 py-1.5 text-[0.8125rem] font-semibold leading-[1.3] text-brand-deep">
            Questions from programme teams
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-3xl font-semibold leading-[1.2] text-ink md:text-[2.75rem]"
          >
            Frequently asked <span className="block text-primary">questions</span>
          </h2>
          <p className="text-sm leading-[1.4] text-muted-foreground">
            {"Can't find what you're looking for? "}
            <Link
              href="/contact"
              className="font-semibold text-primary underline underline-offset-4 hover:text-brand-deep"
            >
              Talk to us
            </Link>
            .
          </p>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-5 font-medium leading-[1.4] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                <span className="text-pretty">{faq.question}</span>
                <Plus aria-hidden="true" className="size-5 shrink-0 group-open:hidden" />
                <Minus aria-hidden="true" className="hidden size-5 shrink-0 group-open:block" />
              </summary>
              <div className="flex flex-col items-start gap-3 pb-5 pr-9">
                <p className="text-sm leading-[1.5] text-muted-foreground text-pretty">
                  {faq.answer}
                </p>
                {faq.link ? (
                  <Link
                    href={faq.link.href}
                    className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {faq.link.label}
                  </Link>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
