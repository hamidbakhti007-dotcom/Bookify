export type CategoryId = 'barber' | 'teacher' | 'dentist'

export interface ServiceCategory {
  id: CategoryId
  name: string
  description: string
  image: string
}

export interface ProviderServiceItem {
  id: string
  name: string
  description: string
  price: string
  durationMinutes: number
}

export interface ProfessionalListing {
  id: string
  name: string
  businessName: string
  phone: string
  address: string
  rating: number
  reviewCount: number
  bio: string
  isAvailable: boolean
  categoryId: CategoryId
  image: string
  services: readonly ProviderServiceItem[]
}

export interface PlatformMetric {
  value: number
  suffix: '+' | ''
  label: string
}

export interface CustomerReview {
  name: string
  location: string
  quote: string
  rating: number
}

export interface BookingStep {
  title: string
  description: string
}

export interface FrequentlyAskedQuestion {
  question: string
  answer: string
}

export interface TimeSlotOption {
  time: string
  available: boolean
}

export interface UserProfileData {
  username: string
  phone: string
  email: string
  avatar: string
}

export interface AuthUser {
  username: string
  email: string
  avatar?: string
  role: 'user' | 'provider'
}

export interface BookingHistoryItem {
  id: string
  serviceName: string
  date: string
  time: string
  providerId: string
  providerName: string
  providerAvatar: string
  price: string
}

export type DashboardBookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'done'
  | 'not_show'

export interface DashboardBooking {
  id: string
  customerName: string
  customerPhone: string
  customerAvatar: string
  serviceName: string
  price: string
  time: string
  durationMinutes: number
  status: DashboardBookingStatus
  dateIso: string
}

export interface DashboardServiceItem {
  id: string
  name: string
  description: string
  priceAmount: number
  currencyLabel: string
  durationMinutes: number
  breakMinutes: number
}

export interface ServicePerformanceStat {
  name: string
  bookings: number
}

export interface ProviderProfileSettings {
  fullName: string
  businessName: string
  email: string
  phone: string
  categoryId: CategoryId | ''
  breakMinutes: number
  address: string
  mapsUrl: string
  avatar: string
}

export interface BookifyService {
  listCategories(): readonly ServiceCategory[]
  listProfessionals(): readonly ProfessionalListing[]
  getProfessionalById(id: string): ProfessionalListing | undefined
  listTimeSlots(providerId: string, dateIso: string): readonly TimeSlotOption[]
  getUserProfile(): UserProfileData
  listBookingHistory(): readonly BookingHistoryItem[]
  listDashboardBookings(dateIso: string): readonly DashboardBooking[]
  listDashboardServices(): readonly DashboardServiceItem[]
  listServicePerformance(dateIso: string): readonly ServicePerformanceStat[]
  getProviderProfileSettings(): ProviderProfileSettings
  listStates(): readonly string[]
  listMetrics(): readonly PlatformMetric[]
  listReviews(): readonly CustomerReview[]
  listBookingSteps(): readonly BookingStep[]
  listFaqs(): readonly FrequentlyAskedQuestion[]
}
