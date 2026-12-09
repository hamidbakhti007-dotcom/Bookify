import type {
  BookifyService,
  BookingStep,
  CustomerReview,
  FrequentlyAskedQuestion,
  PlatformMetric,
  ProfessionalListing,
  ServiceCategory,
} from '../types/bookify'

const categories: readonly ServiceCategory[] = [
  {
    id: 'barber',
    name: 'Barber',
    description: 'Find a trusted barber and choose a time that works for you.',
    image: '/images/Secondary_barber.webp',
  },
  {
    id: 'teacher',
    name: 'Teacher',
    description: 'Connect with private tutors for lessons that fit your schedule.',
    image: '/images/Teacher.webp',
  },
  {
    id: 'dentist',
    name: 'Dentist',
    description: 'Book a visit with a local dental professional in minutes.',
    image: '/images/Secondary_dental.webp',
  },
]

const professionals: readonly ProfessionalListing[] = [
  {
    id: 'omar-said',
    name: 'Omar Said',
    businessName: 'BrightDental',
    phone: '0554280470',
    address: '11 Rue Merzouki, Rue Abdelkrim Seghir, El Biar, Algiers',
    rating: 5,
    categoryId: 'dentist',
    image: '/images/Support_agent.webp',
  },
  {
    id: 'walid-bensaid',
    name: 'Walid Bensaid',
    businessName: 'Studio Barber',
    phone: '0550123489',
    address: '24 Rue Larbi Ben M’hidi, Oran',
    rating: 4.9,
    categoryId: 'barber',
    image: '/images/big_barber.webp',
  },
  {
    id: 'yasmine-cherif',
    name: 'Yasmine Cherif',
    businessName: 'Atlas Learning',
    phone: '0561782345',
    address: 'Cité 1200 Logements, Blida',
    rating: 5,
    categoryId: 'teacher',
    image: '/images/Teacher.webp',
  },
]

const metrics: readonly PlatformMetric[] = [
  { value: 2_000, suffix: '+', label: 'Professional' },
  { value: 10_000, suffix: '+', label: 'Customer' },
  { value: 200, suffix: '', label: 'Partner' },
  { value: 50, suffix: '', label: 'Location' },
]

const reviews: readonly CustomerReview[] = [
  {
    name: 'Sam',
    location: 'Algiers',
    quote:
      'I found a nearby barber, picked a time, and was in the chair without waiting around. Booking was simple.',
    rating: 5,
  },
  {
    name: 'Nadia',
    location: 'Oran',
    quote:
      'Booking my dentist appointment online saved me a call. I could compare available times and choose what suited me.',
    rating: 5,
  },
  {
    name: 'Yacine',
    location: 'Blida',
    quote:
      'We found a great maths tutor for my daughter and arranged her first lesson in just a few minutes.',
    rating: 5,
  },
  {
    name: 'Lina',
    location: 'Constantine',
    quote:
      'I like seeing local options in one place. Bookify made it easy to fit a haircut into my week.',
    rating: 5,
  },
]

const bookingSteps: readonly BookingStep[] = [
  {
    title: 'Browse Services',
    description: 'Explore local professionals by category.',
  },
  {
    title: 'Book An Appointment',
    description: 'Choose a service, date, and available time.',
  },
  {
    title: 'Confirm Your Appointment',
    description: 'Review your details and confirm your booking.',
  },
  {
    title: 'All Done',
    description: 'Get ready for your appointment.',
  },
]

const faqs: readonly FrequentlyAskedQuestion[] = [
  {
    question: 'How do I book an appointment?',
    answer:
      'Choose a category, browse professionals near you, then select an available service and time. You can review your details before confirming.',
  },
  {
    question: 'Can I cancel or change my appointment?',
    answer:
      'Yes. Open your booking details to request a new time or cancel. Any provider-specific notice period will be shown with the appointment.',
  },
  {
    question: 'Which services can I book on Bookify?',
    answer:
      'Bookify helps you find barbers, dentists, and private tutors. We are growing our network of trusted local professionals across Algeria.',
  },
  {
    question: 'Is Bookify available in my city?',
    answer:
      'Bookify is expanding across Algeria. Search your city and category to see the professionals and appointment times currently available nearby.',
  },
]

export const bookifyService: BookifyService = {
  listCategories: () => categories,
  listProfessionals: () => professionals,
  listMetrics: () => metrics,
  listReviews: () => reviews,
  listBookingSteps: () => bookingSteps,
  listFaqs: () => faqs,
}
