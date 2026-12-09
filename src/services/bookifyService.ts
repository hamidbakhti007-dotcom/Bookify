import type {
  BookifyService,
  BookingStep,
  CustomerReview,
  FrequentlyAskedQuestion,
  PlatformMetric,
  ProfessionalListing,
  ServiceCategory,
  TimeSlotOption,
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
    reviewCount: 230,
    bio: 'Omar is a professional dentist with 15 years of experience, specializing in dental surgeries.',
    isAvailable: true,
    categoryId: 'dentist',
    image: '/images/Support_agent.webp',
    services: [
      {
        id: 'root-canal',
        name: 'Root Canal',
        description: 'A dental surgery performed to remove damaged canals and protect the tooth.',
        price: '7000DA',
        durationMinutes: 48,
      },
      {
        id: 'teeth-whitening',
        name: 'Teeth Whitening',
        description: 'In-clinic brightening session designed for safe, natural-looking enamel care.',
        price: '5500DA',
        durationMinutes: 40,
      },
      {
        id: 'dental-checkup',
        name: 'Dental Checkup & Scaling',
        description: 'Routine oral examination with ultrasonic plaque removal and polishing.',
        price: '3000DA',
        durationMinutes: 30,
      },
      {
        id: 'composite-filling',
        name: 'Composite Tooth Filling',
        description: 'Tooth-colored resin restoration to repair cavities naturally.',
        price: '4500DA',
        durationMinutes: 35,
      },
      {
        id: 'wisdom-extraction',
        name: 'Wisdom Tooth Extraction',
        description: 'Gentle surgical removal under local anesthesia with aftercare guidance.',
        price: '8000DA',
        durationMinutes: 50,
      },
      {
        id: 'ceramic-crown',
        name: 'Ceramic Crown Fitting',
        description: 'Custom-matched protective porcelain crown for damaged teeth.',
        price: '18000DA',
        durationMinutes: 60,
      },
    ],
  },
  {
    id: 'walid-bensaid',
    name: 'Walid Bensaid',
    businessName: 'Studio Barber',
    phone: '0550123489',
    address: '24 Rue Larbi Ben M’hidi, Oran',
    rating: 4.9,
    reviewCount: 164,
    bio: 'Walid is an experienced master barber with 9 years in modern fades, classic cuts, and beard grooming.',
    isAvailable: true,
    categoryId: 'barber',
    image: '/images/big_barber.webp',
    services: [
      {
        id: 'skin-fade',
        name: 'Skin Fade & Styling',
        description: 'Precision fade tailored to your head shape with wash and matte finish.',
        price: '1200DA',
        durationMinutes: 35,
      },
      {
        id: 'beard-trim',
        name: 'Beard Trim & Hot Towel',
        description: 'Detailed razor shaping paired with a soothing warm towel treatment.',
        price: '800DA',
        durationMinutes: 25,
      },
      {
        id: 'full-grooming',
        name: 'Full Grooming Package',
        description: 'Complete haircut, beard styling, and relaxing scalp massage.',
        price: '1800DA',
        durationMinutes: 55,
      },
      {
        id: 'classic-scissor-cut',
        name: 'Classic Scissor Cut',
        description: 'Clean executive scissor trim with natural texture and blow-dry finish.',
        price: '1100DA',
        durationMinutes: 30,
      },
      {
        id: 'keratin-wash',
        name: 'Deep Conditioning Wash',
        description: 'Revitalizing hair wash and scalp treatment for softer, healthy hair.',
        price: '700DA',
        durationMinutes: 20,
      },
    ],
  },
  {
    id: 'yasmine-cherif',
    name: 'Yasmine Cherif',
    businessName: 'Atlas Learning',
    phone: '0561782345',
    address: 'Cité 1200 Logements, Blida',
    rating: 5,
    reviewCount: 118,
    bio: 'Yasmine is a certified private tutor with 11 years of experience preparing students for national exams.',
    isAvailable: true,
    categoryId: 'teacher',
    image: '/images/Teacher.webp',
    services: [
      {
        id: 'math-intensive',
        name: 'Mathematics Intensive',
        description: 'Focused one-on-one problem solving covering algebra, calculus, and exam methods.',
        price: '2500DA',
        durationMinutes: 60,
      },
      {
        id: 'physics-session',
        name: 'Physics & Mechanics Session',
        description: 'Structured concept review and guided past-paper practice for high school students.',
        price: '2500DA',
        durationMinutes: 60,
      },
      {
        id: 'bac-prep',
        name: 'BAC Exam Prep Workshop',
        description: 'Timed mock problem walkthrough with personalized study plan feedback.',
        price: '4000DA',
        durationMinutes: 90,
      },
      {
        id: 'study-coaching',
        name: 'Weekly Study Coaching',
        description: 'Customized weekly revision schedule, homework review, and progress tracking.',
        price: '2000DA',
        durationMinutes: 45,
      },
    ],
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

const dailyTimeSlots = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
  '09:00 PM',
] as const

function listTimeSlots(providerId: string, dateIso: string): readonly TimeSlotOption[] {
  const seed = [...`${providerId}:${dateIso}`].reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const unavailableA = seed % 7 === 0 ? (seed % dailyTimeSlots.length) : -1
  const unavailableB = seed % 4 === 0 ? ((seed + 5) % dailyTimeSlots.length) : -1

  return dailyTimeSlots.map((time, index) => ({
    time,
    available: index !== unavailableA && index !== unavailableB,
  }))
}

export const bookifyService: BookifyService = {
  listCategories: () => categories,
  listProfessionals: () => professionals,
  getProfessionalById: (id) => professionals.find((professional) => professional.id === id),
  listTimeSlots,
  listMetrics: () => metrics,
  listReviews: () => reviews,
  listBookingSteps: () => bookingSteps,
  listFaqs: () => faqs,
}
