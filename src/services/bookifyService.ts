import type {
  BookifyService,
  BookingHistoryItem,
  BookingStep,
  CustomerReview,
  DashboardBooking,
  DashboardBookingStatus,
  DashboardServiceItem,
  FrequentlyAskedQuestion,
  PlatformMetric,
  ProfessionalListing,
  ProviderProfileSettings,
  ServiceCategory,
  ServicePerformanceStat,
  TimeSlotOption,
  UserProfileData,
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
  {
    id: 'sarah-khelifi',
    name: 'Sarah Khelifi',
    businessName: 'SmileCare Clinic',
    phone: '0552841930',
    address: '8 Boulevard Zighoud Youcef, Hydra, Algiers',
    rating: 4.9,
    reviewCount: 185,
    bio: 'Sarah is a cosmetic and restorative dentist dedicated to comfortable, modern dental care.',
    isAvailable: true,
    categoryId: 'dentist',
    image: '/images/Primary_dentist.webp',
    services: [
      {
        id: 'smile-whitening',
        name: 'LED Teeth Whitening',
        description: 'Gentle LED-activated whitening for noticeably brighter teeth in one visit.',
        price: '6000DA',
        durationMinutes: 45,
      },
      {
        id: 'orthodontic-consult',
        name: 'Aligner Consultation',
        description: 'Digital bite assessment and custom clear-aligner treatment plan.',
        price: '2500DA',
        durationMinutes: 30,
      },
      {
        id: 'porcelain-veneer',
        name: 'Porcelain Veneer Consult',
        description: 'Personalized smile design evaluation for ultra-thin natural veneers.',
        price: '3500DA',
        durationMinutes: 40,
      },
      {
        id: 'deep-cleaning',
        name: 'Deep Periodontal Cleaning',
        description: 'Thorough gum and sub-gingival scaling with soothing antibacterial rinse.',
        price: '4500DA',
        durationMinutes: 45,
      },
    ],
  },
  {
    id: 'karim-bouzid',
    name: 'Karim Bouzid',
    businessName: 'Dentalis Algiers',
    phone: '0560934128',
    address: '17 Rue Didouche Mourad, Algiers Center',
    rating: 4.8,
    reviewCount: 142,
    bio: 'Karim brings 12 years of general and pediatric dentistry experience with a calm, family-friendly approach.',
    isAvailable: true,
    categoryId: 'dentist',
    image: '/images/Secondary_dental.webp',
    services: [
      {
        id: 'pediatric-checkup',
        name: 'Kids Dental Checkup',
        description: 'Friendly first checkup, fluoride protection, and gentle brushing coaching.',
        price: '2000DA',
        durationMinutes: 25,
      },
      {
        id: 'molar-filling',
        name: 'Molar Cavity Filling',
        description: 'Durable composite filling matched to natural tooth shade.',
        price: '4200DA',
        durationMinutes: 35,
      },
      {
        id: 'panoramic-xray',
        name: 'Digital X-Ray & Review',
        description: 'High-precision dental imaging with complete specialist review.',
        price: '2500DA',
        durationMinutes: 20,
      },
      {
        id: 'night-guard',
        name: 'Custom Night Guard',
        description: 'Protective custom-molded guard to prevent nighttime teeth grinding.',
        price: '9000DA',
        durationMinutes: 30,
      },
    ],
  },
  {
    id: 'amine-mansouri',
    name: 'Amine Mansouri',
    businessName: 'Constantine Dental',
    phone: '0557412960',
    address: '5 Avenue Aouati Mostefa, Constantine',
    rating: 5,
    reviewCount: 97,
    bio: 'Amine specializes in implantology and pain-free restorative treatments in central Constantine.',
    isAvailable: true,
    categoryId: 'dentist',
    image: '/images/Primary_dentist.webp',
    services: [
      {
        id: 'implant-consult',
        name: 'Dental Implant Assessment',
        description: '3D scan evaluation and step-by-step implant restoration plan.',
        price: '3500DA',
        durationMinutes: 40,
      },
      {
        id: 'scaling-polish',
        name: 'Scaling & Airflow Polish',
        description: 'Stain removal and ultrasonic tartar cleaning for fresh gums.',
        price: '3200DA',
        durationMinutes: 30,
      },
      {
        id: 'root-retreatment',
        name: 'Endodontic Care',
        description: 'Microscope-assisted root treatment for lasting tooth preservation.',
        price: '7500DA',
        durationMinutes: 50,
      },
      {
        id: 'emergency-relief',
        name: 'Urgent Toothache Relief',
        description: 'Same-day diagnostic exam and immediate pain relief care.',
        price: '2800DA',
        durationMinutes: 30,
      },
    ],
  },
  {
    id: 'mehdi-ziani',
    name: 'Mehdi Ziani',
    businessName: 'Cut & Craft Barber',
    phone: '0553601944',
    address: '12 Rue Khemisti, Bab Ezzouar, Algiers',
    rating: 4.9,
    reviewCount: 204,
    bio: 'Mehdi runs a modern neighborhood barbershop known for sharp tapers, lineups, and express service.',
    isAvailable: true,
    categoryId: 'barber',
    image: '/images/Secondary_barber.webp',
    services: [
      {
        id: 'taper-fade',
        name: 'Low Taper & Lineup',
        description: 'Clean temple taper with crisp hairline detailing and styling.',
        price: '1000DA',
        durationMinutes: 30,
      },
      {
        id: 'beard-sculpture',
        name: 'Beard Sculpt & Oil',
        description: 'Precision clipper fade into straight-razor cheek and neck lines.',
        price: '750DA',
        durationMinutes: 25,
      },
      {
        id: 'vip-groom',
        name: 'VIP Cut & Steam Facial',
        description: 'Full haircut, beard trim, and purifying steam towel facial.',
        price: '2200DA',
        durationMinutes: 60,
      },
      {
        id: 'kids-cut',
        name: 'Junior Haircut',
        description: 'Patient, clean haircut tailored for kids and teens.',
        price: '800DA',
        durationMinutes: 25,
      },
    ],
  },
  {
    id: 'sofiane-hamdi',
    name: 'Sofiane Hamdi',
    businessName: 'Heritage Grooming',
    phone: '0559247811',
    address: '30 Boulevard de la Soummam, Annaba',
    rating: 4.8,
    reviewCount: 129,
    bio: 'Sofiane blends classic Algerian barbering craftsmanship with contemporary men’s styling.',
    isAvailable: true,
    categoryId: 'barber',
    image: '/images/big_barber.webp',
    services: [
      {
        id: 'executive-cut',
        name: 'Executive Haircut',
        description: 'Tailored scissor-over-comb cut with rinse and blow-dry styling.',
        price: '1300DA',
        durationMinutes: 40,
      },
      {
        id: 'hot-shave',
        name: 'Traditional Hot Shave',
        description: 'Three-towel straight razor shave with soothing aftershave balm.',
        price: '900DA',
        durationMinutes: 30,
      },
      {
        id: 'black-mask',
        name: 'Charcoal Mask & Trim',
        description: 'Deep pore cleansing mask paired with a sharp beard trim.',
        price: '1200DA',
        durationMinutes: 35,
      },
      {
        id: 'event-prep',
        name: 'Event & Wedding Grooming',
        description: 'Complete haircut, shave, and styling package for special occasions.',
        price: '2500DA',
        durationMinutes: 65,
      },
    ],
  },
  {
    id: 'bilel-rahamni',
    name: 'Bilel Rahmani',
    businessName: 'FreshFade Lounge',
    phone: '0562184930',
    address: '9 Rue de la Liberté, Setif',
    rating: 4.9,
    reviewCount: 151,
    bio: 'Bilel specializes in textured crops, skin fades, and clean beard geometry.',
    isAvailable: true,
    categoryId: 'barber',
    image: '/images/Secondary_barber.webp',
    services: [
      {
        id: 'crop-fade',
        name: 'Textured Crop & Fade',
        description: 'High-texture top styling paired with a seamless skin fade.',
        price: '1200DA',
        durationMinutes: 35,
      },
      {
        id: 'beard-clean',
        name: 'Express Beard Shape',
        description: 'Quick, crisp beard alignment and razor edge finish.',
        price: '700DA',
        durationMinutes: 20,
      },
      {
        id: 'duo-cut',
        name: 'Haircut & Beard Combo',
        description: 'Full cut, beard shaping, wash, and finishing tonic.',
        price: '1700DA',
        durationMinutes: 50,
      },
      {
        id: 'buzz-lineup',
        name: 'Buzz Cut & Lineup',
        description: 'Even clipper guard cut with clean contours around ears and neck.',
        price: '800DA',
        durationMinutes: 20,
      },
    ],
  },
  {
    id: 'nadia-benali',
    name: 'Nadia Benali',
    businessName: 'Horizon Academy',
    phone: '0551839204',
    address: '14 Rue Abane Ramdane, Tizi Ouzou',
    rating: 5,
    reviewCount: 134,
    bio: 'Nadia is a bilingual French and English language coach helping students and professionals speak fluently.',
    isAvailable: true,
    categoryId: 'teacher',
    image: '/images/Women_phone.webp',
    services: [
      {
        id: 'english-fluency',
        name: 'English Speaking Lab',
        description: 'Interactive conversation practice focused on pronunciation and confidence.',
        price: '2200DA',
        durationMinutes: 60,
      },
      {
        id: 'french-writing',
        name: 'French Essay & Grammar',
        description: 'Structured writing workshops for BEM and BAC exam essays.',
        price: '2000DA',
        durationMinutes: 60,
      },
      {
        id: 'ielts-prep',
        name: 'IELTS Prep Session',
        description: 'Targeted speaking and listening drills with timed mock feedback.',
        price: '3200DA',
        durationMinutes: 75,
      },
      {
        id: 'business-comm',
        name: 'Business Communication',
        description: 'Interview prep, presentations, and workplace email skills.',
        price: '2800DA',
        durationMinutes: 60,
      },
    ],
  },
  {
    id: 'racim-ouali',
    name: 'Racim Ouali',
    businessName: 'Code & Logic Lab',
    phone: '0556391842',
    address: '21 Rue des Frères Bouadou, Bir Mourad Raïs, Algiers',
    rating: 4.9,
    reviewCount: 89,
    bio: 'Racim teaches Python, algorithms, and computer science fundamentals for university and high-school learners.',
    isAvailable: true,
    categoryId: 'teacher',
    image: '/images/Teacher.webp',
    services: [
      {
        id: 'python-basics',
        name: 'Python Foundations',
        description: 'Hands-on coding lesson covering loops, functions, and problem solving.',
        price: '2500DA',
        durationMinutes: 60,
      },
      {
        id: 'algorithms-session',
        name: 'Algorithms & Data Structures',
        description: 'Guided exercises on recursion, trees, and university exam problems.',
        price: '3000DA',
        durationMinutes: 75,
      },
      {
        id: 'web-starter',
        name: 'Web Dev Mentoring',
        description: 'Build responsive HTML, CSS, and TypeScript projects step by step.',
        price: '2800DA',
        durationMinutes: 60,
      },
      {
        id: 'project-review',
        name: 'Graduation Project Coaching',
        description: 'Code architecture review and debugging support for PFE students.',
        price: '3500DA',
        durationMinutes: 90,
      },
    ],
  },
  {
    id: 'ines-mokhtari',
    name: 'Ines Mokhtari',
    businessName: 'Medina Science Tutoring',
    phone: '0563940175',
    address: '6 Rue Ben Badis, Oran',
    rating: 5,
    reviewCount: 112,
    bio: 'Ines coaches science-stream students in biology, chemistry, and structured exam techniques.',
    isAvailable: true,
    categoryId: 'teacher',
    image: '/images/Women_phone.webp',
    services: [
      {
        id: 'chemistry-review',
        name: 'Organic Chemistry Review',
        description: 'Clear reaction mechanisms and guided calculation drills.',
        price: '2300DA',
        durationMinutes: 60,
      },
      {
        id: 'biology-bac',
        name: 'Natural Sciences BAC Prep',
        description: 'Diagram analysis and scientific reasoning practice for final exams.',
        price: '2400DA',
        durationMinutes: 60,
      },
      {
        id: 'small-group',
        name: '2-Student Revision Session',
        description: 'Collaborative problem-solving session for study partners.',
        price: '3600DA',
        durationMinutes: 90,
      },
      {
        id: 'past-papers',
        name: 'Timed Past-Paper Clinic',
        description: 'Full exam simulation with detailed rubric-based corrections.',
        price: '2800DA',
        durationMinutes: 75,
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

const defaultUserProfile: UserProfileData = {
  username: '',
  phone: '',
  email: '',
  avatar: '/images/Women_phone.webp',
}

const bookingHistory: readonly BookingHistoryItem[] = [
  {
    id: 'bk-1',
    serviceName: 'Root Canal',
    date: '28 Nov 2026',
    time: '10:30 AM',
    providerId: 'omar-said',
    providerName: 'Omar Said',
    providerAvatar: '/images/Support_agent.webp',
    price: '7000DA',
  },
  {
    id: 'bk-2',
    serviceName: 'Teeth Whitening',
    date: '12 Nov 2026',
    time: '09:00 AM',
    providerId: 'omar-said',
    providerName: 'Omar Said',
    providerAvatar: '/images/Support_agent.webp',
    price: '5500DA',
  },
  {
    id: 'bk-3',
    serviceName: 'Dental Checkup & Scaling',
    date: '21 Oct 2026',
    time: '02:30 PM',
    providerId: 'omar-said',
    providerName: 'Omar Said',
    providerAvatar: '/images/Support_agent.webp',
    price: '3000DA',
  },
  {
    id: 'bk-4',
    serviceName: 'Skin Fade & Styling',
    date: '09 Oct 2026',
    time: '04:00 PM',
    providerId: 'walid-bensaid',
    providerName: 'Walid Bensaid',
    providerAvatar: '/images/big_barber.webp',
    price: '1200DA',
  },
  {
    id: 'bk-5',
    serviceName: 'Mathematics Intensive',
    date: '29 Sep 2026',
    time: '05:00 PM',
    providerId: 'yasmine-cherif',
    providerName: 'Yasmine Cherif',
    providerAvatar: '/images/Teacher.webp',
    price: '2500DA',
  },
  {
    id: 'bk-6',
    serviceName: 'LED Teeth Whitening',
    date: '14 Sep 2026',
    time: '11:00 AM',
    providerId: 'sarah-khelifi',
    providerName: 'Sarah Khelifi',
    providerAvatar: '/images/Primary_dentist.webp',
    price: '6000DA',
  },
  {
    id: 'bk-7',
    serviceName: 'Low Taper & Lineup',
    date: '02 Sep 2026',
    time: '06:00 PM',
    providerId: 'mehdi-ziani',
    providerName: 'Mehdi Ziani',
    providerAvatar: '/images/Secondary_barber.webp',
    price: '1000DA',
  },
  {
    id: 'bk-8',
    serviceName: 'English Speaking Lab',
    date: '19 Aug 2026',
    time: '01:00 PM',
    providerId: 'nadia-benali',
    providerName: 'Nadia Benali',
    providerAvatar: '/images/Women_phone.webp',
    price: '2200DA',
  },
  {
    id: 'bk-9',
    serviceName: 'Molar Cavity Filling',
    date: '05 Aug 2026',
    time: '10:00 AM',
    providerId: 'karim-bouzid',
    providerName: 'Karim Bouzid',
    providerAvatar: '/images/Secondary_dental.webp',
    price: '4200DA',
  },
]

const dashboardServices: readonly DashboardServiceItem[] = [
  {
    id: 'srv-root-canal',
    name: 'Root Canal Treatment',
    description: 'Effective and comfortable treatment to save damaged teeth.',
    priceAmount: 120,
    currencyLabel: 'DZD',
    durationMinutes: 45,
    breakMinutes: 10,
  },
  {
    id: 'srv-whitening',
    name: 'Teeth Whitening',
    description: 'Professional whitening for a brighter, more confident smile.',
    priceAmount: 150,
    currencyLabel: 'DZD',
    durationMinutes: 60,
    breakMinutes: 10,
  },
  {
    id: 'srv-consultation',
    name: 'Dental Consultation',
    description: 'A complete oral health check and personalised advice.',
    priceAmount: 60,
    currencyLabel: 'DZD',
    durationMinutes: 30,
    breakMinutes: 10,
  },
  {
    id: 'srv-cleaning',
    name: 'Dental Cleaning',
    description: 'Gentle scaling and polishing for healthier teeth and gums.',
    priceAmount: 80,
    currencyLabel: 'DZD',
    durationMinutes: 30,
    breakMinutes: 10,
  },
  {
    id: 'srv-filling',
    name: 'Dental Filling',
    description: 'Restore damaged teeth with a natural-looking filling.',
    priceAmount: 100,
    currencyLabel: 'DZD',
    durationMinutes: 40,
    breakMinutes: 10,
  },
  {
    id: 'srv-bonding',
    name: 'Composite Bonding',
    description: 'Smooth resin contouring to fix chipped or uneven tooth edges.',
    priceAmount: 110,
    currencyLabel: 'DZD',
    durationMinutes: 40,
    breakMinutes: 10,
  },
  {
    id: 'srv-extraction',
    name: 'Wisdom Extraction',
    description: 'Safe, comfortable extraction with local anesthesia and follow-up.',
    priceAmount: 140,
    currencyLabel: 'DZD',
    durationMinutes: 50,
    breakMinutes: 10,
  },
  {
    id: 'srv-crown',
    name: 'Ceramic Crown',
    description: 'Custom-fitted porcelain crown designed to match natural enamel.',
    priceAmount: 260,
    currencyLabel: 'DZD',
    durationMinutes: 60,
    breakMinutes: 10,
  },
]

const dashboardCustomerPool = [
  { name: 'Amir K.', avatar: '/images/Support_agent.webp', phone: '0551 23 45 67' },
  { name: 'Sarah B.', avatar: '/images/Women_phone.webp', phone: '0551 23 45 67' },
  { name: 'Amar R.', avatar: '/images/big_barber.webp', phone: '0551 23 45 67' },
  { name: 'Lina M.', avatar: '/images/Teacher.webp', phone: '0551 23 45 67' },
  { name: 'Yacine H.', avatar: '/images/Support_agent.webp', phone: '0551 23 45 67' },
  { name: 'Nadia Z.', avatar: '/images/Women_phone.webp', phone: '0554 81 19 42' },
  { name: 'Karim T.', avatar: '/images/big_barber.webp', phone: '0560 44 21 09' },
  { name: 'Ines D.', avatar: '/images/Teacher.webp', phone: '0557 39 82 14' },
  { name: 'Walid M.', avatar: '/images/Support_agent.webp', phone: '0552 67 04 38' },
  { name: 'Meriem S.', avatar: '/images/Women_phone.webp', phone: '0561 95 73 20' },
] as const

const dashboardTimePool = [
  '10:00 AM',
  '11:30 AM',
  '12:30 PM',
  '09:00 AM',
  '09:30 AM',
  '01:00 PM',
  '02:00 PM',
  '03:30 PM',
  '04:30 PM',
  '05:30 PM',
  '06:30 PM',
  '08:00 AM',
] as const

// 24 bookings matching 4 Pending, 8 Confirmed, 2 In Progress, 9 Done, 1 Not Show
const defaultStatusSequence: readonly DashboardBookingStatus[] = [
  'pending',
  'confirmed',
  'in_progress',
  'done',
  'not_show',
  'pending',
  'pending',
  'pending',
  'confirmed',
  'confirmed',
  'confirmed',
  'confirmed',
  'confirmed',
  'confirmed',
  'confirmed',
  'in_progress',
  'done',
  'done',
  'done',
  'done',
  'done',
  'done',
  'done',
  'done',
]

function listDashboardBookings(dateIso: string): readonly DashboardBooking[] {
  const seed = [...dateIso].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const isDefaultDate = dateIso === '2026-12-05'
  const total = isDefaultDate ? 24 : 14 + (seed % 9)

  return Array.from({ length: total }, (_, index) => {
    const customer = isDefaultDate
      ? dashboardCustomerPool[index % dashboardCustomerPool.length]
      : dashboardCustomerPool[(index + seed) % dashboardCustomerPool.length]
    const service = isDefaultDate
      ? dashboardServices[index % 5]
      : dashboardServices[(index + seed) % dashboardServices.length]
    const status = isDefaultDate
      ? defaultStatusSequence[index]
      : defaultStatusSequence[(index + seed) % defaultStatusSequence.length]

    return {
      id: `${dateIso}-bk-${index + 1}`,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerAvatar: customer.avatar,
      serviceName: service.name,
      price: `${service.priceAmount} ${service.currencyLabel}`,
      time: dashboardTimePool[index % dashboardTimePool.length],
      durationMinutes: service.durationMinutes,
      status,
      dateIso,
    }
  })
}

function listServicePerformance(dateIso: string): readonly ServicePerformanceStat[] {
  if (dateIso === '2026-12-05') {
    return [
      { name: 'Root Canal', bookings: 8 },
      { name: 'Whitening', bookings: 6 },
      { name: 'Consultation', bookings: 5 },
      { name: 'Cleaning', bookings: 3 },
      { name: 'Filling', bookings: 2 },
    ]
  }

  const seed = [...dateIso].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const names = ['Root Canal', 'Whitening', 'Consultation', 'Cleaning', 'Filling']
  return names.map((name, index) => ({
    name,
    bookings: Math.max(1, 7 - index - ((seed + index) % 2)),
  }))
}

const defaultProviderProfileSettings: ProviderProfileSettings = {
  fullName: 'Omar Said',
  businessName: 'BrightDental',
  email: 'omar@brightdental.dz',
  phone: '0554 28 04 70',
  categoryId: 'dentist',
  breakMinutes: 10,
  address: '11 Rue Merzouki, Rue Abdelkrim Seghir, Algiers',
  mapsUrl: 'https://maps.google.com/?q=BrightDental+Algiers',
  avatar: '/images/Support_agent.webp',
}

const algerianStates: readonly string[] = [
  'Algiers',
  'Oran',
  'Blida',
  'Constantine',
  'Annaba',
  'Setif',
  'Tizi Ouzou',
  'Bejaia',
  'Tlemcen',
  'Batna',
]

export const bookifyService: BookifyService = {
  listCategories: () => categories,
  listProfessionals: () => professionals,
  getProfessionalById: (id) => professionals.find((professional) => professional.id === id),
  listTimeSlots,
  getUserProfile: () => defaultUserProfile,
  listBookingHistory: () => bookingHistory,
  listDashboardBookings,
  listDashboardServices: () => dashboardServices,
  listServicePerformance,
  getProviderProfileSettings: () => defaultProviderProfileSettings,
  listStates: () => algerianStates,
  listMetrics: () => metrics,
  listReviews: () => reviews,
  listBookingSteps: () => bookingSteps,
  listFaqs: () => faqs,
}
