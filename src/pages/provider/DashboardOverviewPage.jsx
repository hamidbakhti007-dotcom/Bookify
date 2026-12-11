import { useEffect, useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { DashboardOverview } from '../../components/dashboard/DashboardOverview'
import {
  buildMockDashboardBookings,
  buildMockServicePerformance,
  fetchMockDb,
} from '../../mockData'

export function DashboardOverviewPage() {
  const navigate = useNavigate()
  const { selectedDate, setSelectedDate } = useOutletContext()
  const [bookings, setBookings] = useState([])
  const [services, setServices] = useState([])
  const [performanceStats, setPerformanceStats] = useState([])

  const getBookings = async (dateIso) => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setBookings(buildMockDashboardBookings(db, dateIso))
        return true
      }

      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/bookings.php?date=${encodeURIComponent(dateIso)}`,
        {
          credentials: 'include',
        },
      )
      const data = await response.json()
      if (!response.ok) return false

      setBookings(data)
      return true
    } catch {
      setBookings([])
      return false
    }
  }

  const getServices = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setServices(db.dashboardServices || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/services.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setServices(data)
      return true
    } catch {
      setServices([])
      return false
    }
  }

  const getPerformance = async (dateIso) => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setPerformanceStats(buildMockServicePerformance(db, dateIso))
        return true
      }

      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/performance.php?date=${encodeURIComponent(dateIso)}`,
        {
          credentials: 'include',
        },
      )
      const data = await response.json()
      if (!response.ok) return false

      setPerformanceStats(data)
      return true
    } catch {
      setPerformanceStats([])
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await Promise.all([
        getBookings(selectedDate),
        getServices(),
        getPerformance(selectedDate),
      ])
    }

    loadEverything()
  }, [selectedDate])

  const updateBookingStatus = async (bookingId, nextStatus) => {
    if (import.meta.env.VITE_SERVER_URL) {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/bookings.php`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: bookingId, status: nextStatus }),
      })
      if (!response.ok) return false
    }

    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId ? { ...item, status: nextStatus } : item,
      ),
    )
    return true
  }

  return (
    <DashboardOverview
      selectedDate={selectedDate}
      onSelectDate={setSelectedDate}
      bookings={bookings}
      services={services}
      performanceStats={performanceStats}
      onUpdateBookingStatus={updateBookingStatus}
      onViewAllServices={() => navigate('/dashboard/services')}
    />
  )
}
