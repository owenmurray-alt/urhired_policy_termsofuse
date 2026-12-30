import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { BarrierStats } from '@/components/barrier-stats'
import { HowItWorks } from '@/components/how-it-works'
import { WhoWeWorkWith } from '@/components/who-we-work-with'
import { ProgrammeFeatures } from '@/components/programme-features'
import { Impact } from '@/components/impact'
import { Principles } from '@/components/principles'
import { LearnerStories } from '@/components/learner-stories'
import { Faq } from '@/components/faq'
import { BookDemo } from '@/components/book-demo'
import { DownloadApp } from '@/components/download-app'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <BarrierStats />
        <HowItWorks />
        <WhoWeWorkWith />
        <ProgrammeFeatures />
        <Impact />
        <Principles />
        <LearnerStories />
        <Faq />
        <BookDemo />
        <DownloadApp />
      </main>
      <SiteFooter />
    </div>
  )
}
