import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './components/layout/AuthProvider'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { PageTransitionProvider, PageTransitionShell } from './components/layout/PageTransition'
import { HeroSection } from './components/HeroSection'
import { SearchAndReviewsSection } from './components/SearchAndReviewsSection'
import { CategoriesGrid } from './components/CategoriesGrid'
import { HowItWorks } from './components/HowItWorks'
import { FaqSection } from './components/FaqSection'
import { DiscoveryPage } from './pages/DiscoveryPage'
import { ProviderProfilePage } from './pages/ProviderProfilePage'
import { BookingPage } from './pages/BookingPage'
import { ThankYouPage } from './pages/ThankYouPage'
import { UserProfilePage } from './pages/UserProfilePage'
import { ProviderDashboardPage } from './pages/ProviderDashboardPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

function HomePage() {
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

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PageTransitionProvider>
          <PageTransitionShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/discover" element={<DiscoveryPage />} />
              <Route path="/providers/:providerId" element={<ProviderProfilePage />} />
              <Route path="/book/:providerId/:serviceId?" element={<BookingPage />} />
              <Route path="/thank-you/:providerId?" element={<ThankYouPage />} />
              <Route path="/profile" element={<UserProfilePage />} />
              <Route path="/dashboard/:section?" element={<ProviderDashboardPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageTransitionShell>
        </PageTransitionProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
