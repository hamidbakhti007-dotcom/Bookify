import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { DashboardBookings } from '../../components/dashboard/DashboardBookings'
import { buildMockDashboardBookings, fetchMockDb } from '../../mockData'

export function DashboardBookingsPage() {
  const { selectedDate, setSelectedDate } = useOutletContext()
  const [bookings, setBookings] = useState([])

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

  useEffect(() => {
    const loadEverything = async () => {
      await getBookings(selectedDate)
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
    <DashboardBookings
      selectedDate={selectedDate}
      onSelectDate={setSelectedDate}
      bookings={bookings}
      onUpdateBookingStatus={updateBookingStatus}
    />
  )
}
