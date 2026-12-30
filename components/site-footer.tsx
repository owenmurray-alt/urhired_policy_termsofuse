import Image from 'next/image'

import { CookieSettingsButton } from '@/components/cookie-settings-button'
import {
  LINKEDIN_COMPANY_URL,
  LINKEDIN_FOUNDER_URL,
  LinkedInLink,
} from '@/components/linkedin-link'
import { BOOK_DEMO_URL } from '@/lib/site-links'

const footerLink = 'transition-colors hover:text-ink-foreground'
const footerLinkedIn = 'text-ink-foreground hover:text-brand-soft'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid w-full max-w-312 gap-10 px-5 py-14 sm:px-6 md:grid-cols-[2.6fr_1.6fr_auto] md:gap-12 md:py-18">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex rounded-lg bg-background px-3 py-2">
              <Image
                src="/assets/urhired-wordmark.png"
                alt="ur hired"
                width={120}
                height={47}
                className="h-6 w-auto object-contain"
              />
            </span>
            <Image
              src="/figma/neurodiversity-infinity.webp"
              alt="Neurodiversity infinity symbol"
              width={160}
              height={82}
              className="w-8 object-contain"
            />
          </div>
          <p className="max-w-110 text-lg leading-[1.4] text-brand-soft text-pretty">
            AI-powered interview coaching, deployed through the organisations already supporting
            your community.
          </p>
          <LinkedInLink href={LINKEDIN_COMPANY_URL} className={footerLinkedIn}>
            Follow URHired on LinkedIn
          </LinkedInLink>
        </div>

        <nav aria-label="Company" className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold leading-[1.4]">Company</h2>
          <ul className="flex flex-col gap-4 text-sm leading-[1.4] text-brand-soft">
            <li>
              <a href="/#who" className={footerLink}>
                For organisations
              </a>
            </li>
            <li>
              <a href="/#faq" className={footerLink}>
                Security
              </a>
            </li>
            <li>
              <a
                href={BOOK_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                Book an intro
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href="/#get-the-app" className={footerLink}>
                Download the app
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col items-start gap-4">
          <h2 className="text-sm font-semibold leading-[1.4]">Contact</h2>
          <address className="flex flex-col gap-4 text-sm not-italic leading-[1.4] text-brand-soft">
            <span>Owen Murray</span>
            <span>6 Fern Road, Sandyford</span>
            <span>Dublin, D18 FP98, Ireland</span>
            <a href="tel:+353838046428" className={footerLink}>
              +353 83 804 6428
            </a>
          </address>
          <LinkedInLink href={LINKEDIN_FOUNDER_URL} className={footerLinkedIn}>
            Owen Murray on LinkedIn
          </LinkedInLink>
        </div>
      </div>

      <div className="mx-auto w-full max-w-312 px-5 sm:px-6">
        <div className="flex flex-col gap-3 border-t border-ink-foreground/15 py-8 pr-16 text-[0.8125rem] md:pr-20 2xl:pr-0 leading-[1.4] text-brand-soft sm:flex-row sm:items-center sm:justify-between">
          <span>URhired.ie · Company No. 722170, registered in Ireland</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="/privacy-policy" className={footerLink}>
              Privacy Policy
            </a>
            <a href="/terms-of-use" className={footerLink}>
              Terms of Use
            </a>
            <CookieSettingsButton className={footerLink} />
          </div>
        </div>
      </div>
    </footer>
  )
}
