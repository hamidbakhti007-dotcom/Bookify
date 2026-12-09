import { useState, type PropsWithChildren } from 'react'
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa6'
import { motion } from 'motion/react'

export const authInputClass =
  'mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400'

interface PasswordInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  autoComplete?: string
}

export function PasswordInput({
  label,
  value,
  onChange,
  placeholder = '••••••••',
  autoComplete,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
      {label}
      <div className="relative mt-1.5">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-neutral-900 placeholder:text-neutral-400"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-neutral-500 hover:text-neutral-800"
        >
          {visible ? (
            <FaEyeSlash aria-hidden="true" className="size-4" />
          ) : (
            <FaEye aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
    </label>
  )
}

interface AuthSplitLayoutProps extends PropsWithChildren {
  onBack: () => void
  backLabel?: string
  showcaseImage: string
  showcaseAlt: string
  showcaseTitle: string
  showcaseDescription: string
}

export function AuthSplitLayout({
  children,
  onBack,
  backLabel = 'Back',
  showcaseImage,
  showcaseAlt,
  showcaseTitle,
  showcaseDescription,
}: AuthSplitLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative flex flex-col justify-center bg-white px-5 py-16 sm:px-10 lg:px-14">
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="absolute left-5 top-5 grid size-9 place-items-center rounded-lg border border-neutral-200 bg-white text-neutral-700 shadow-xs transition-colors hover:bg-neutral-50 sm:left-7 sm:top-7"
        >
          <FaArrowLeft aria-hidden="true" className="size-3.5" />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md"
        >
          {children}
        </motion.div>
      </div>

      <div className="booking-backdrop hidden flex-col items-center justify-center p-10 lg:flex xl:p-14">
        <div className="w-full max-w-lg">
          <img
            src={showcaseImage}
            alt={showcaseAlt}
            className="h-[28rem] w-full rounded-2xl object-cover object-center shadow-lg"
          />
          <div className="mt-5 rounded-xl border border-neutral-200/80 bg-white/95 p-5 shadow-xs">
            <p className="text-base font-semibold text-neutral-950">{showcaseTitle}</p>
            <p className="mt-1 text-xs leading-5 text-neutral-600">{showcaseDescription}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
