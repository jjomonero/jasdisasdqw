import { Header } from "@/components/header"
import { EnhancedHeroSection } from "@/components/enhanced-hero-section"
import { ProblemsSection } from "@/components/problems-section"
import { SolutionSection } from "@/components/solution-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingSection } from "@/components/pricing-section"
import { FinalCTASection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"
import { AIChatWidget } from "@/components/ai-chat-widget"
import { AnalyticsTracker } from "@/components/analytics-tracker"
import { ScrollProgress } from "@/components/scroll-progress"
import { CookieBanner } from "@/components/cookie-banner"
import { BackToTop } from "@/components/back-to-top"
import { LoadingScreen } from "@/components/loading-screen"
import { StructuredData } from "@/components/structured-data"
import { AEOMeta } from "@/components/aeo-meta"

export default function Home() {
  return (
    <>
      <StructuredData />
      <AEOMeta />

      <LoadingScreen />

      <ScrollProgress />

      <AnalyticsTracker />

      <main className="min-h-screen">
        <Header />
        <EnhancedHeroSection />
        <ProblemsSection />
        <SolutionSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <FinalCTASection />
        <Footer />
        <AIChatWidget />

        <BackToTop />
      </main>

      <CookieBanner />
    </>
  )
}
