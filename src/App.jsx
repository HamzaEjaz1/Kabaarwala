import { lazy, Suspense } from 'react'
import Cities from './components/Cities'
import Compare from './components/Compare'
import CTA from './components/CTA'
import FAQ from './components/FAQ'
import AppSocialBar from './components/AppSocialBar'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MarqueeRates from './components/MarqueeRates'
import PickupBag from './components/PickupBag'
import ScrollProgress from './components/ScrollProgress'
import SectionFallback from './components/SectionFallback'
import Seo from './components/Seo'
import Steps from './components/Steps'
import StickyCta from './components/StickyCta'
import Trust from './components/Trust'
import { BagProvider } from './context/BagContext'

const RateBoard = lazy(() => import('./components/RateBoard'))
const WhatWeBuy = lazy(() => import('./components/WhatWeBuy'))
const BookingForm = lazy(() => import('./components/BookingForm'))
const Business = lazy(() => import('./components/Business'))
const Testimonials = lazy(() => import('./components/Testimonials'))

export default function App() {
  return (
    <BagProvider>
      <Seo />
      <ScrollProgress />
      <Header />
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
      <AppSocialBar />
      <Footer />
      <PickupBag />
      <StickyCta />
    </BagProvider>
  )
}