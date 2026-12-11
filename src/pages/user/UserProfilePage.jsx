import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useAuth } from '../../components/layout/authContext'
import { usePageTransition } from '../../components/layout/pageTransitionContext'
import { Pagination } from '../../components/discovery/Pagination'
import { paginateItems } from '../../components/discovery/paginationUtils'
import { fetchMockDb } from '../../mockData'

const inputClass =
  'mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400'

function BookingHistoryCard({ item, onOpenProvider }) {
  const providerPath = `/providers/${item.providerId}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-xs sm:grid-cols-[1.45fr_1fr_1.15fr_auto] sm:px-6"
    >
      <div className="min-w-0">
        <p className="text-xs text-neutral-400">Service</p>
        <p className="mt-0.5 truncate text-sm font-semibold text-neutral-900 sm:text-base">
          {item.serviceName}
        </p>
      </div>

      <div>
        <p className="text-sm font-medium text-neutral-900">{item.date}</p>
        <p className="mt-0.5 text-xs text-neutral-500">{item.time}</p>
      </div>

      <a
        href={providerPath}
        onClick={(event) => onOpenProvider(event, providerPath)}
        className="group inline-flex min-w-0 items-center gap-3 justify-self-start"
      >
        <img
          src={item.providerAvatar}
          alt=""
          loading="lazy"
          className="size-9 shrink-0 rounded-full border border-neutral-200 object-cover"
        />
        <span className="truncate text-sm font-medium text-neutral-800 group-hover:text-brand-700">
          {item.providerName}
        </span>
      </a>

      <div className="sm:text-right">
        <p className="text-xs text-neutral-400">Price</p>
        <p className="mt-0.5 text-sm font-semibold text-brand-700 sm:text-base">{item.price}</p>
      </div>
    </motion.article>
  )
}

function UserProfileForm({ initialProfile, user, onUpdateAuthUser }) {
  const [savedProfile, setSavedProfile] = useState(initialProfile)
  const [username, setUsername] = useState(initialProfile.username)
  const [phone, setPhone] = useState(initialProfile.phone)
  const [email, setEmail] = useState(initialProfile.email)
  const [avatarUrl, setAvatarUrl] = useState(initialProfile.avatar)
  const [objectUrl, setObjectUrl] = useState(null)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [statusMessage, setStatusMessage] = useState({
    type: 'neutral',
    text: 'Review your details before saving.',
  })

  const fileInputRef = useRef(null)

  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [objectUrl])

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const nextObjectUrl = URL.createObjectURL(file)
    if (objectUrl) URL.revokeObjectURL(objectUrl)
    setObjectUrl(nextObjectUrl)
    setAvatarUrl(nextObjectUrl)
    setStatusMessage({ type: 'neutral', text: 'Photo updated. Save changes to apply.' })
  }

  const handleCancel = () => {
    setUsername(savedProfile.username)
    setPhone(savedProfile.phone)
    setEmail(savedProfile.email)
    setAvatarUrl(savedProfile.avatar)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setStatusMessage({ type: 'neutral', text: 'Review your details before saving.' })
  }

  const updateUserProfile = async (nextProfile) => {
    if (!import.meta.env.VITE_SERVER_URL) {
      return true
    }

    const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/user_profile.php`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(nextProfile),
    })
    const data = await response.json()

    if (!response.ok) {
      setStatusMessage({
        type: 'error',
        text: data.error || 'Could not update profile.',
      })
      return false
    }

    return true
  }

  const handleSave = async (event) => {
    event.preventDefault()

    const wantsPasswordChange = Boolean(currentPassword || newPassword || confirmPassword)
    if (wantsPasswordChange) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        setStatusMessage({
          type: 'error',
          text: 'Fill in all three password fields to update your password.',
        })
        return
      }
      if (newPassword !== confirmPassword) {
        setStatusMessage({
          type: 'error',
          text: 'New password and confirmation do not match.',
        })
        return
      }
    }

    const nextProfile = {
      username: username.trim(),
      phone: phone.trim(),
      email: email.trim(),
      avatar: avatarUrl,
      ...(wantsPasswordChange ? { currentPassword, newPassword } : {}),
    }

    const updated = await updateUserProfile(nextProfile)
    if (!updated) return

    setSavedProfile(nextProfile)

    if (user?.role === 'user') {
      onUpdateAuthUser({
        username: nextProfile.username || user.username,
        email: nextProfile.email || user.email,
        avatar: avatarUrl,
      })
    }

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setStatusMessage({ type: 'success', text: 'Profile changes saved.' })
  }

  return (
    <form
      onSubmit={handleSave}
      className="mt-8 grid items-start gap-6 lg:grid-cols-[17rem_1fr]"
    >
      <section
        aria-label="Profile photo"
        className="rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm"
      >
        <h2 className="text-base font-semibold text-neutral-900">Profile photo</h2>
        <img
          src={avatarUrl}
          alt="Your profile"
          className="mx-auto mt-5 size-24 rounded-full border border-neutral-200 object-cover"
        />
        <p className="mt-4 text-sm font-semibold text-neutral-900">Make it yours</p>
        <p className="mt-1 text-xs text-neutral-500">Choose a photo that feels like you.</p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          aria-label="Upload profile image"
          onChange={handleImageChange}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 shadow-xs hover:bg-neutral-50"
        >
          Edit Profile Image
        </button>

        <p className="mt-5 border-t border-neutral-100 pt-4 text-xs text-neutral-400">
          Your photo is part of your profile.
        </p>
      </section>

      <div className="space-y-6">
        <section
          aria-label="Personal information"
          className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-base font-semibold text-neutral-900">Personal information</h2>
          <p className="mt-1 text-xs text-neutral-500">
            Update your username and contact details.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Username
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter your username"
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Phone number
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Enter your phone number"
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-neutral-800 sm:col-span-2 sm:text-sm">
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section
          aria-label="Password"
          className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-base font-semibold text-neutral-900">Password</h2>
          <p className="mt-1 text-xs text-neutral-500">
            Leave these fields blank to keep your current password.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Current password
              <input
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                placeholder="Enter current password"
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              New password
              <input
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                placeholder="Enter new password"
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Confirm new password
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Repeat new password"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p
            role={statusMessage.type === 'error' ? 'alert' : 'status'}
            className={`text-xs font-medium ${
              statusMessage.type === 'error'
                ? 'text-error-600'
                : statusMessage.type === 'success'
                  ? 'text-success-600'
                  : 'text-neutral-500'
            }`}
          >
            {statusMessage.text}
          </p>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 shadow-xs hover:bg-neutral-50 sm:text-sm"
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="brand-gradient rounded-lg px-5 py-2 text-xs font-semibold text-white shadow-sm sm:text-sm"
            >
              Save Changes
            </motion.button>
          </div>
        </div>
      </div>
    </form>
  )
}

export function UserProfilePage() {
  const { user, updateUser } = useAuth()
  const { handleLinkClick } = usePageTransition()
  const [defaultProfile, setDefaultProfile] = useState(null)
  const [bookings, setBookings] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  const getUserProfile = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setDefaultProfile(db.userProfile)
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/user_profile.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setDefaultProfile(data)
      return true
    } catch {
      return false
    }
  }

  const getBookingHistory = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setBookings(db.bookingHistory || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/booking_history.php`, {
        credentials: 'include',
      })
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
      await Promise.all([getUserProfile(), getBookingHistory()])
    }

    loadEverything()
  }, [])

  const resolvedProfile = defaultProfile
    ? user?.role === 'user'
      ? {
          ...defaultProfile,
          username: user.username || defaultProfile.username,
          email: user.email || defaultProfile.email,
          avatar: user.avatar || defaultProfile.avatar,
        }
      : defaultProfile
    : null

  const {
    currentPage: safePage,
    totalPages,
    pageItems: pageBookings,
  } = paginateItems(bookings, currentPage)

  return (
    <main id="top" className="booking-backdrop pb-12 pt-28 sm:pb-16 sm:pt-36">
      <div className="page-shell">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm">
          <a
            href="/"
            onClick={(event) => handleLinkClick(event, '/')}
            className="text-neutral-500 hover:text-brand-700"
          >
            Account
          </a>
          <span aria-hidden="true" className="text-neutral-400">
            /
          </span>
          <span className="font-medium text-brand-700">My profile</span>
        </nav>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
          My profile
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Manage your personal information and keep your account up to date.
        </p>

        {resolvedProfile ? (
          <UserProfileForm
            key={`${resolvedProfile.username}-${resolvedProfile.email}`}
            initialProfile={resolvedProfile}
            user={user}
            onUpdateAuthUser={updateUser}
          />
        ) : (
          <div className="mt-8 h-80 animate-pulse rounded-2xl bg-white/80" />
        )}

        <section aria-label="Booking history" className="mt-12 sm:mt-14">
          <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
            Booking history
          </h2>
          <p className="mt-1 text-sm text-neutral-600">Review your previous appointments.</p>

          <motion.div
            key={safePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mt-6 grid gap-3.5"
          >
            {pageBookings.map((item) => (
              <BookingHistoryCard
                key={item.id}
                item={item}
                onOpenProvider={handleLinkClick}
              />
            ))}
          </motion.div>

          <div className="mt-8">
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              ariaLabel="Booking history pages"
              align="start"
            />
          </div>
        </section>
      </div>
    </main>
  )
}
