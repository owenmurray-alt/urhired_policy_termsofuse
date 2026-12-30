import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { BarrierStats } from '@/components/barrier-stats'
import { HowItWorks } from '@/components/how-it-works'
import { TrustStrip } from '@/components/trust-strip'
import { Packages } from '@/components/packages'
import { ProductTour } from '@/components/product-tour'
import { Outcomes } from '@/components/outcomes'
import { PartnerSteps } from '@/components/partner-steps'
import { Demo } from '@/components/demo'
import { Mission } from '@/components/mission'
import { Testimonial } from '@/components/testimonial'
import { Faq } from '@/components/faq'
import { Cta } from '@/components/cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <BarrierStats />
        <HowItWorks />
        <TrustStrip />
        <Packages />
        <ProductTour />
        <Outcomes />
        <PartnerSteps />
        <Demo />
        <Mission />
        <Testimonial />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  )
}
