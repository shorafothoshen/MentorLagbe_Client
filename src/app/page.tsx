import { FeaturedTuitions } from "@/components/home/FeaturedTuitions"
import { Hero } from "@/components/home/Hero"
import { HowItWorks } from "@/components/home/HowItWorks"
import { PricingSection } from "@/components/home/PricingSection"
import { Testimonials } from "@/components/home/Testimonials"
import { TopSubjects } from "@/components/home/TopSubjects"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedTuitions />
        <HowItWorks />
        <TopSubjects />
        <Testimonials />
        <PricingSection />
      </main>
      <Footer />
    </>
  )
}
