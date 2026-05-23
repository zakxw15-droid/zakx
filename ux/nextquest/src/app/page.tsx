import Hero from "@/components/Hero"
import ProblemSection from "@/components/ProblemSection"
import SolutionSection from "@/components/SolutionSection"
import ServicesOverview from "@/components/ServicesOverview"
import PackagesOverview from "@/components/PackagesOverview"
import UseCasesOverview from "@/components/UseCasesOverview"
import WhySection from "@/components/WhySection"
import ProcessSteps from "@/components/ProcessSteps"
import FAQ from "@/components/FAQ"
import ContactCTA from "@/components/ContactCTA"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <ServicesOverview />
      <PackagesOverview />
      <UseCasesOverview />
      <WhySection />
      <ProcessSteps />
      <FAQ />
      <ContactCTA />
    </>
  )
}
