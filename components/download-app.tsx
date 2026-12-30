import Image from 'next/image'

import {
  BreakdownCard,
  GreetingRow,
  ReportSummaryCard,
  StatusBar,
  SunriseGlow,
} from '@/components/phone-parts'
import { StoreLinks } from '@/components/store-links'

function DownloadPhone() {
  return (
    <div
      role="img"
      aria-label="Tessa app home screen greeting Alex, with an interview report card showing a score of 68 out of 100."
      className="relative mx-auto h-[340px] w-[300px] max-w-full md:h-[400px]"
    >
      <div className="phone-screen absolute left-1/2 top-0 h-[520px] w-[264px] -translate-x-1/2 overflow-hidden rounded-t-[2.25rem] border-[5px] border-ink shadow-float md:top-11">
        <SunriseGlow size="size-[210px]" />
        <StatusBar />
        <GreetingRow title="Hello, Alex" className="px-3.5 pt-1.5" />
        <div className="relative mx-auto mt-5 h-[92px] w-[96px] overflow-hidden">
          <Image
            src="/figma/tessa-coach.webp"
            alt=""
            width={640}
            height={960}
            sizes="96px"
            className="w-full"
          />
        </div>
      </div>
      <div className="absolute inset-x-0 top-[172px] flex flex-col gap-5 md:top-[216px]">
        <ReportSummaryCard />
        <BreakdownCard />
      </div>
    </div>
  )
}

export function DownloadApp() {
  return (
    <section id="get-the-app" aria-labelledby="download-heading" className="bg-secondary">
      <div className="mx-auto w-full max-w-312 px-5 pt-8 sm:px-6 md:pt-12">
        <div className="grid gap-10 overflow-hidden rounded-t-[2.5rem] border-[1.5px] border-b-0 border-input bg-linear-to-b from-background to-muted px-5 pt-10 md:grid-cols-[1.8fr_1fr] md:gap-6 md:px-16 md:pt-0">
          <div className="flex items-center gap-8 md:py-16">
            <Image
              src="/assets/qr-get-the-app.svg"
              alt="QR code that opens the Tessa download links on your phone"
              width={148}
              height={148}
              unoptimized
              className="hidden size-37 shrink-0 rounded-2xl border border-border bg-card p-2 shadow-tile lg:block"
            />
            <div className="flex flex-col gap-5">
              <p className="text-sm font-semibold leading-[1.4] text-primary">For learners</p>
              <h2
                id="download-heading"
                className="font-heading text-3xl font-semibold leading-[1.2] text-ink text-balance md:text-4xl"
              >
                Download Tessa. <span className="text-primary">Practise from anywhere.</span>
              </h2>
              <StoreLinks />
            </div>
          </div>
          <DownloadPhone />
        </div>
      </div>
    </section>
  )
}
