import { CategoriesGrid } from './components/CategoriesGrid'
import { FaqSection } from './components/FaqSection'
import { FooterWordmark } from './components/FooterWordmark'
import { HeroSection } from './components/HeroSection'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { SearchAndReviewsSection } from './components/SearchAndReviewsSection'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SearchAndReviewsSection />
        <CategoriesGrid />
        <HowItWorks />
        <FaqSection />
      </main>
      <FooterWordmark />
    </>
  )
}

export default App
