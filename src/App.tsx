import { CategoriesGrid } from './components/CategoriesGrid'
import { FaqSection } from './components/FaqSection'
import { HeroSection } from './components/HeroSection'
import { HowItWorks } from './components/HowItWorks'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { SearchAndReviewsSection } from './components/SearchAndReviewsSection'

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SearchAndReviewsSection />
        <CategoriesGrid />
        <HowItWorks />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}

export default App
