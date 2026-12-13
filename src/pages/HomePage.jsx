import { lazy, Suspense } from 'react'
import Cities from '../components/Cities'
import Compare from '../components/Compare'
import CTA from '../components/CTA'
import FAQ from '../components/FAQ'
import Hero from '../components/Hero'
import MarqueeRates from '../components/MarqueeRates'
import Seo from '../components/Seo'
import SectionFallback from '../components/SectionFallback'
import Steps from '../components/Steps'
import Trust from '../components/Trust'

const RateBoard = lazy(() => import('../components/RateBoard'))
const WhatWeBuy = lazy(() => import('../components/WhatWeBuy'))
const BookingForm = lazy(() => import('../components/BookingForm'))
const Business = lazy(() => import('../components/Business'))
const Testimonials = lazy(() => import('../components/Testimonials'))

export default function HomePage() {
  return (
    <>
      <Seo meta={{ path: '/' }} />
      <main id="main-content">
        <Hero />
        <MarqueeRates />
        <Trust />
        <Compare />
        <Steps />
        <Suspense fallback={<SectionFallback height="min-h-[520px]" />}>
          <RateBoard />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <WhatWeBuy />
        </Suspense>
        <Suspense fallback={<SectionFallback height="min-h-[400px]" />}>
          <BookingForm />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Business />
        </Suspense>
        <Suspense fallback={<SectionFallback height="min-h-[320px]" />}>
          <Testimonials />
        </Suspense>
        <Cities />
        <FAQ />
        <CTA />
      </main>
    </>
  )
}