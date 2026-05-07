import HeroSection from '@/modules/company/HeroSection'
import TrustSection from '@/modules/company/TrustSection'
import ServicesSection from '@/modules/services/ServicesSection'
import StatsSection from '@/modules/company/StatsSection'
import CTASection from '@/modules/company/CTASection'
import BrandsSection from '@/modules/company/BrandsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandsSection />
      <TrustSection />
      <ServicesSection />
      <StatsSection />
      <CTASection />
    </>
  )
}
