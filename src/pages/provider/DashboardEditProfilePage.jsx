import { useOutletContext } from 'react-router-dom'
import { DashboardEditProfile } from '../../components/dashboard/DashboardEditProfile'

export function DashboardEditProfilePage() {
  const { providerProfile, setProviderProfile } = useOutletContext()

  const updateProviderProfile = async (nextProfile) => {
    if (import.meta.env.VITE_SERVER_URL) {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/provider_profile.php`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nextProfile),
      })
      const data = await response.json()
      if (!response.ok) return false

      setProviderProfile(data)
      return true
    }

    setProviderProfile(nextProfile)
    return true
  }

  if (!providerProfile) {
    return <div className="h-96 animate-pulse rounded-2xl bg-white/80" />
  }

  return (
    <DashboardEditProfile
      key={providerProfile.email}
      profile={providerProfile}
      onSaveProfile={updateProviderProfile}
    />
  )
}
