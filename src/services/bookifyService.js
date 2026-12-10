const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || ''
let dbPromise = null

async function fetchDbJson() {
  if (!dbPromise) {
    dbPromise = fetch('/db.json').then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch /db.json (${response.status})`)
      }
      return response.json()
    })
  }
  return dbPromise
}

async function apiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) return null

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`)
  }
  return response.json()
}

function hashSeed(input) {
  return [...input].reduce((sum, char) => sum + char.charCodeAt(0), 0)
}

export const bookifyService = {
  async listCategories() {
    const remote = await apiRequest('/categories')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.categories
  },

  async listProfessionals() {
    const remote = await apiRequest('/professionals')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.professionals
  },

  async getProfessionalById(id) {
    const remote = await apiRequest(`/professionals/${encodeURIComponent(id)}`)
    if (remote) return remote
    const db = await fetchDbJson()
    return db.professionals.find((professional) => professional.id === id)
  },

  async listTimeSlots(providerId, dateIso) {
    const remote = await apiRequest(
      `/timeSlots?providerId=${encodeURIComponent(providerId)}&dateIso=${encodeURIComponent(dateIso)}`,
    )
    if (remote && Array.isArray(remote) && remote.length > 0) return remote

    const db = await fetchDbJson()
    const slots = (db.dailyTimeSlots || []).map((slot) =>
      typeof slot === 'string' ? slot : slot.time,
    )
    const seed = hashSeed(`${providerId}:${dateIso}`)
    const unavailableA = seed % 7 === 0 ? seed % slots.length : -1
    const unavailableB = seed % 4 === 0 ? (seed + 5) % slots.length : -1

    return slots.map((time, index) => ({
      time,
      available: index !== unavailableA && index !== unavailableB,
    }))
  },

  async createBooking(payload) {
    const remote = await apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    if (remote) return remote
    return { id: `bk-${Date.now()}`, ...payload }
  },

  async getUserProfile() {
    const remote = await apiRequest('/userProfile')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.userProfile
  },

  async updateUserProfile(profile) {
    const remote = await apiRequest('/userProfile', {
      method: 'PATCH',
      body: JSON.stringify(profile),
    })
    if (remote) return remote
    return profile
  },

  async listBookingHistory() {
    const remote = await apiRequest('/bookingHistory')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.bookingHistory
  },

  async listDashboardBookings(dateIso) {
    const remote = await apiRequest(
      `/dashboardBookings?dateIso=${encodeURIComponent(dateIso)}`,
    )
    if (remote && Array.isArray(remote) && remote.length > 0) return remote

    const db = await fetchDbJson()
    const exactMatches = db.dashboardBookings.filter((item) => item.dateIso === dateIso)
    if (exactMatches.length > 0) return exactMatches

    const seed = hashSeed(dateIso)
    const total = 14 + (seed % 9)
    const templateBookings = db.dashboardBookings
    const templateServices = db.dashboardServices

    return Array.from({ length: total }, (_, index) => {
      const base = templateBookings[(index + seed) % templateBookings.length]
      const service = templateServices[(index + seed) % templateServices.length]
      return {
        ...base,
        id: `${dateIso}-bk-${index + 1}`,
        serviceName: service.name,
        price: `${service.priceAmount} ${service.currencyLabel}`,
        durationMinutes: service.durationMinutes,
        dateIso,
      }
    })
  },

  async updateDashboardBookingStatus(bookingId, status) {
    const remote = await apiRequest(`/dashboardBookings/${encodeURIComponent(bookingId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
    if (remote) return remote
    return { id: bookingId, status }
  },

  async listDashboardServices() {
    const remote = await apiRequest('/dashboardServices')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.dashboardServices
  },

  async createDashboardService(payload) {
    const remote = await apiRequest('/dashboardServices', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    if (remote) return remote
    return { id: `srv-${Date.now()}`, ...payload }
  },

  async updateDashboardService(serviceId, payload) {
    const remote = await apiRequest(`/dashboardServices/${encodeURIComponent(serviceId)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    })
    if (remote) return remote
    return { id: serviceId, ...payload }
  },

  async deleteDashboardService(serviceId) {
    const remote = await apiRequest(`/dashboardServices/${encodeURIComponent(serviceId)}`, {
      method: 'DELETE',
    })
    if (remote) return remote
    return { id: serviceId, deleted: true }
  },

  async listServicePerformance(dateIso) {
    const remote = await apiRequest(
      `/servicePerformance?dateIso=${encodeURIComponent(dateIso)}`,
    )
    if (remote && Array.isArray(remote) && remote.length > 0) return remote

    const db = await fetchDbJson()
    if (dateIso === '2026-12-05') return db.servicePerformance

    const seed = hashSeed(dateIso)
    return db.servicePerformance.map((stat, index) => ({
      name: stat.name,
      bookings: Math.max(1, 7 - index - ((seed + index) % 2)),
    }))
  },

  async getProviderProfileSettings() {
    const remote = await apiRequest('/providerProfile')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.providerProfile
  },

  async updateProviderProfileSettings(profile) {
    const remote = await apiRequest('/providerProfile', {
      method: 'PATCH',
      body: JSON.stringify(profile),
    })
    if (remote) return remote
    return profile
  },

  async listStates() {
    const remote = await apiRequest('/states')
    if (remote) return remote.map((state) => (typeof state === 'string' ? state : state.name))
    const db = await fetchDbJson()
    return (db.states || []).map((state) => (typeof state === 'string' ? state : state.name))
  },

  async listMetrics() {
    const remote = await apiRequest('/metrics')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.metrics
  },

  async listReviews() {
    const remote = await apiRequest('/reviews')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.reviews
  },

  async listBookingSteps() {
    const remote = await apiRequest('/bookingSteps')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.bookingSteps
  },

  async listFaqs() {
    const remote = await apiRequest('/faqs')
    if (remote) return remote
    const db = await fetchDbJson()
    return db.faqs
  },

  async loginUser({ email }) {
    const remote = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
    if (remote) return remote

    const db = await fetchDbJson()
    const normalizedEmail = email.trim().toLowerCase()
    const isProviderLogin =
      normalizedEmail === db.providerProfile.email.toLowerCase() ||
      normalizedEmail.includes('omar') ||
      normalizedEmail.includes('provider') ||
      normalizedEmail.includes('dental') ||
      normalizedEmail.includes('barber')

    return {
      username: normalizedEmail.split('@')[0] || 'User',
      email: normalizedEmail,
      role: isProviderLogin ? 'provider' : 'user',
    }
  },

  async registerUser(payload) {
    const remote = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    if (remote) return remote
    return {
      username: payload.username,
      email: payload.email,
      avatar: payload.avatar,
      role: payload.role,
    }
  },
}
