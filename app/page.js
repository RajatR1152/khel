import Cards from '@/components/Cards'
import Events from '@/components/Events'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import ImpactSection from '@/components/Impact'
import Snapshot from '@/components/Snapshot'
import Support from '@/components/Support'
import React from 'react'

export default function page() {
  return (
    <>
      <Hero />
      <Snapshot />
      <Cards />
      <ImpactSection />
      <Support />
      <Events />
      <Footer/>
    </>
  )
}
