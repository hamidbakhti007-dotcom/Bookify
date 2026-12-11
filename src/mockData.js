let dbPromise = null

export async function fetchMockDb() {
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

export function hashSeed(input) {
  return [...input].reduce((sum, char) => sum + char.charCodeAt(0), 0)
}

export function buildMockTimeSlots(db, providerId, dateIso) {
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
}

export function buildMockDashboardBookings(db, dateIso) {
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
}

export function buildMockServicePerformance(db, dateIso) {
  if (dateIso === '2026-12-05') return db.servicePerformance

  const seed = hashSeed(dateIso)
  return db.servicePerformance.map((stat, index) => ({
    name: stat.name,
    bookings: Math.max(1, 7 - index - ((seed + index) % 2)),
  }))
}
