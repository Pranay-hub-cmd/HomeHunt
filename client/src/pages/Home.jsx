import HeroSection from '@/components/home/HeroSection'
import PropertyCategories from '@/components/home/PropertyCategories'
import FeaturedProperties from '@/components/home/FeaturedProperties'
import StatsSection from '@/components/home/StatsSection'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import CTASection from '@/components/home/CTASection'

function Home() {
  return (
    <>
      <HeroSection />
      <PropertyCategories />
      <FeaturedProperties />
      <StatsSection />
      <WhyChooseUs />
      <CTASection />
    </>
  )
}

export default Home