import { CategoriesGrid } from '../../components/CategoriesGrid'
import { FaqSection } from '../../components/FaqSection'
import { HeroSection } from '../../components/HeroSection'
import { HowItWorks } from '../../components/HowItWorks'
import { SearchAndReviewsSection } from '../../components/SearchAndReviewsSection'

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <SearchAndReviewsSection />
      <CategoriesGrid />
      <HowItWorks />
      <FaqSection />
    </main>
  )
}
