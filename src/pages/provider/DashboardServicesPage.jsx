import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { DashboardServices } from '../../components/dashboard/DashboardServices'
import { ServiceDrawer } from '../../components/dashboard/ServiceDrawer'
import { fetchMockDb } from '../../mockData'

export function DashboardServicesPage() {
  const { providerProfile } = useOutletContext()
  const [services, setServices] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingService, setEditingService] = useState(null)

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

  useEffect(() => {
    const loadEverything = async () => {
      await getServices()
    }

    loadEverything()
  }, [])

  const addService = async (payload) => {
    const breakMinutes = providerProfile?.breakMinutes ?? 10
    const servicePayload = {
      name: payload.name,
      description: payload.description,
      priceAmount: payload.priceAmount,
      currencyLabel: 'DZD',
      durationMinutes: payload.durationMinutes,
      breakMinutes,
    }

    if (!import.meta.env.VITE_SERVER_URL) {
      setServices((prev) => [{ id: `srv-${Date.now()}`, ...servicePayload }, ...prev])
      return true
    }

    const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/services.php`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(servicePayload),
    })
    const data = await response.json()
    if (!response.ok) return false

    setServices((prev) => [data, ...prev])
    return true
  }

  const editService = async (serviceId, payload) => {
    if (import.meta.env.VITE_SERVER_URL) {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/services.php`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: serviceId, ...payload }),
      })
      if (!response.ok) return false
    }

    setServices((prev) =>
      prev.map((item) =>
        item.id === serviceId
          ? {
              ...item,
              name: payload.name,
              description: payload.description,
              priceAmount: payload.priceAmount,
              durationMinutes: payload.durationMinutes,
            }
          : item,
      ),
    )
    return true
  }

  const deleteService = async (serviceId) => {
    if (import.meta.env.VITE_SERVER_URL) {
      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/services.php?id=${encodeURIComponent(serviceId)}`,
        {
          method: 'DELETE',
          credentials: 'include',
        },
      )
      if (!response.ok) return false
    }

    setServices((prev) => prev.filter((item) => item.id !== serviceId))
    return true
  }

  const handleSubmitService = async (payload) => {
    const ok = payload.id
      ? await editService(payload.id, payload)
      : await addService(payload)

    if (ok) {
      setDrawerOpen(false)
      setEditingService(null)
    }
  }

  return (
    <>
      <DashboardServices
        services={services}
        onOpenAdd={() => {
          setEditingService(null)
          setDrawerOpen(true)
        }}
        onOpenEdit={(service) => {
          setEditingService(service)
          setDrawerOpen(true)
        }}
        onDeleteService={deleteService}
      />

      <ServiceDrawer
        open={drawerOpen}
        editingService={editingService}
        breakMinutes={providerProfile?.breakMinutes ?? 10}
        onClose={() => {
          setDrawerOpen(false)
          setEditingService(null)
        }}
        onSubmitService={handleSubmitService}
      />
    </>
  )
}
