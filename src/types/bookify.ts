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

export interface BookifyService {
  listCategories(): readonly ServiceCategory[]
  listProfessionals(): readonly ProfessionalListing[]
  getProfessionalById(id: string): ProfessionalListing | undefined
  listTimeSlots(providerId: string, dateIso: string): readonly TimeSlotOption[]
  getUserProfile(): UserProfileData
  listBookingHistory(): readonly BookingHistoryItem[]
  listMetrics(): readonly PlatformMetric[]
  listReviews(): readonly CustomerReview[]
  listBookingSteps(): readonly BookingStep[]
  listFaqs(): readonly FrequentlyAskedQuestion[]
}
