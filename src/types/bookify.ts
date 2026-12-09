export type CategoryId = 'barber' | 'teacher' | 'dentist'

export interface ServiceCategory {
  id: CategoryId
  name: string
  description: string
  image: string
}

export interface ProfessionalListing {
  id: string
  name: string
  businessName: string
  phone: string
  address: string
  rating: number
  categoryId: CategoryId
  image: string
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

export interface BookifyService {
  listCategories(): readonly ServiceCategory[]
  listProfessionals(): readonly ProfessionalListing[]
  listMetrics(): readonly PlatformMetric[]
  listReviews(): readonly CustomerReview[]
  listBookingSteps(): readonly BookingStep[]
  listFaqs(): readonly FrequentlyAskedQuestion[]
}
