import { Hero } from "@/components/home/Hero"
import { TopSubjects } from "@/components/home/TopSubjects"
import { FeaturedTuitions } from "@/components/home/FeaturedTuitions"
import { HowItWorks } from "@/components/home/HowItWorks"
import { PricingSection } from "@/components/home/PricingSection"
import { Testimonials } from "@/components/home/Testimonials"
import { CtaBanner } from "@/components/home/CtaBanner"

export default function HomePage() {
  return (
    <>
      <Hero />
      <TopSubjects />
      <FeaturedTuitions />
      <HowItWorks />
      <PricingSection />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
