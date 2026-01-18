import { HeroSection } from '@/components/landing/hero-section'
import { VslSection } from '@/components/landing/vsl-section'
import { ProblemSection } from '@/components/landing/problem-section'
import { SolutionSection } from '@/components/landing/solution-section'
import { ModulesCarousel } from '@/components/landing/modules-carousel'
import { BenefitsSection } from '@/components/landing/benefits-section'
import { SocialProofSection } from '@/components/landing/social-proof-section'
import { FaqSection } from '@/components/landing/faq-section'
import { CtaSection } from '@/components/landing/cta-section'
import { Header } from '@/components/landing/header'
import { Footer } from '@/components/landing/footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <VslSection />
        <ProblemSection />
        <SolutionSection />
        <ModulesCarousel />
        <BenefitsSection />
        <SocialProofSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
