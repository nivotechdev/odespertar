import { BenefitsSection } from '@/components/landing/benefits-section'
import { CtaSection } from '@/components/landing/cta-section'
import { FaqSection } from '@/components/landing/faq-section'
import { Footer } from '@/components/landing/footer'
import { Header } from '@/components/landing/header'
import { HeroSection } from '@/components/landing/hero-section'
import { ModulesCarousel } from '@/components/landing/modules-carousel'
import { ProblemSection } from '@/components/landing/problem-section'
import { SocialProofSection } from '@/components/landing/social-proof-section'
import { SolutionSection } from '@/components/landing/solution-section'
import { TopBar } from '@/components/landing/top-bar'
import { GuaranteeSection } from '@/components/landing/guarantee-section'
import { BonusSection } from '@/components/landing/bonus-section'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <TopBar />
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ModulesCarousel />
        <BonusSection />
        <BenefitsSection />
        <GuaranteeSection />
        <SocialProofSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
