import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Partners from '@/components/Partners'
import Transform from '@/components/Transform'
import Journey from '@/components/Journey'
import Ambition from '@/components/Ambition'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import Community from '@/components/Community'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Partners />
      <Transform />
      <Journey />
      <Ambition />
      <Pricing />
      <Testimonials />
      <Community />
      <Footer />
    </main>
  )
}
