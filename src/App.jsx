import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import { AuthLayout } from './components/layouts/AuthLayout'
import { DashboardLayout } from './components/layouts/DashboardLayout'
import { MainLayout } from './components/layouts/MainLayout'
import { RootLayout } from './components/layouts/RootLayout'
import { LoginPage } from './pages/authentication/LoginPage'
import { RegisterPage } from './pages/authentication/RegisterPage'
import { HomePage } from './pages/home/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { DashboardBookingsPage } from './pages/provider/DashboardBookingsPage'
import { DashboardEditProfilePage } from './pages/provider/DashboardEditProfilePage'
import { DashboardOverviewPage } from './pages/provider/DashboardOverviewPage'
import { DashboardServicesPage } from './pages/provider/DashboardServicesPage'
import { BookingPage } from './pages/public/BookingPage'
import { DiscoveryPage } from './pages/public/DiscoveryPage'
import { ProviderProfilePage } from './pages/public/ProviderProfilePage'
import { ThankYouPage } from './pages/public/ThankYouPage'
import { UserProfilePage } from './pages/user/UserProfilePage'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/discover" element={<DiscoveryPage />} />
        <Route path="/providers/:providerId" element={<ProviderProfilePage />} />
        <Route path="/book/:providerId/:serviceId?" element={<BookingPage />} />
        <Route path="/thank-you/:providerId?" element={<ThankYouPage />} />
        <Route path="/profile" element={<UserProfilePage />} />
        <Route path="*" element={<NotFoundPage homeLink="/" />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardOverviewPage />} />
        <Route path="overview" element={<DashboardOverviewPage />} />
        <Route path="bookings" element={<DashboardBookingsPage />} />
        <Route path="services" element={<DashboardServicesPage />} />
        <Route path="profile" element={<DashboardEditProfilePage />} />
        <Route path="*" element={<NotFoundPage homeLink="/dashboard" />} />
      </Route>
    </Route>,
  ),
)

export default function App() {
  return <RouterProvider router={router} />
}
