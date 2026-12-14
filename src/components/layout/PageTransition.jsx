import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PageTransitionContext, usePageTransition } from './pageTransitionContext'

const COVER_DELAY_MS = 220
const ROUTE_REVEAL_DELAY_MS = 520
const HASH_REVEAL_DELAY_MS = 380

function parseTarget(to, currentPathname) {
  if (to.startsWith('#')) {
    return { pathname: currentPathname, search: '', hash: to }
  }

  const hashIndex = to.indexOf('#')
  const beforeHash = hashIndex === -1 ? to : to.slice(0, hashIndex)
  const hash = hashIndex === -1 ? '' : to.slice(hashIndex)
  const searchIndex = beforeHash.indexOf('?')
  const pathname = (searchIndex === -1 ? beforeHash : beforeHash.slice(0, searchIndex)) || '/'
  const search = searchIndex === -1 ? '' : beforeHash.slice(searchIndex)

  return {
    pathname,
    search,
    hash,
  }
}

function scrollToTarget(hash) {
  if (!hash || hash === '#top') {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }

  document.getElementById(hash.slice(1))?.scrollIntoView({
    behavior: 'instant',
    block: 'start',
  })
}

export function PageTransitionProvider({ children }) {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion() ?? false
  const timersRef = useRef([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId))
    timersRef.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const navigateTo = useCallback(
    (to) => {
      const { pathname: targetPath, search: targetSearch, hash: targetHash } = parseTarget(
        to,
        location.pathname,
      )
      const isCrossPage = targetPath !== location.pathname
      const routeChanged =
        isCrossPage || targetSearch !== location.search || targetHash !== location.hash

      clearTimers()

      if (reduceMotion) {
        if (routeChanged) {
          navigate({ pathname: targetPath, search: targetSearch, hash: targetHash })
        }
        window.requestAnimationFrame(() => scrollToTarget(targetHash))
        return
      }

      setIsTransitioning(true)

      const coverTimer = window.setTimeout(() => {
        if (routeChanged) {
          navigate({ pathname: targetPath, search: targetSearch, hash: targetHash })
        }
        window.requestAnimationFrame(() => scrollToTarget(targetHash))
      }, COVER_DELAY_MS)

      const revealTimer = window.setTimeout(
        () => setIsTransitioning(false),
        isCrossPage ? ROUTE_REVEAL_DELAY_MS : HASH_REVEAL_DELAY_MS,
      )

      timersRef.current = [coverTimer, revealTimer]
    },
    [clearTimers, location.hash, location.pathname, location.search, navigate, reduceMotion],
  )

  const handleLinkClick = useCallback(
    (event, to) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      event.preventDefault()
      navigateTo(to)
    },
    [navigateTo],
  )

  const value = useMemo(
    () => ({ isTransitioning, navigateTo, handleLinkClick }),
    [handleLinkClick, isTransitioning, navigateTo],
  )

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            role="status"
            aria-live="polite"
            aria-label="Loading page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-50/95 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <img
                src="/images/bookify_logo.svg"
                alt="Bookify"
                className="h-11 w-auto sm:h-12"
              />
              <div className="relative h-9 w-9" aria-hidden="true">
                <span className="absolute inset-0 rounded-full border-[3px] border-brand-100" />
                <motion.span
                  className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-brand-600 border-r-brand-400"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  )
}

export function PageTransitionShell({ children }) {
  const { isTransitioning } = usePageTransition()
  const location = useLocation()
  const reduceMotion = useReducedMotion() ?? false
  const pageKey = location.pathname.startsWith('/dashboard') ? '/dashboard' : location.pathname

  return (
    <motion.div
      key={pageKey}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={
        reduceMotion
          ? { opacity: 1, y: 0 }
          : isTransitioning
            ? { opacity: 0, y: -14 }
            : { opacity: 1, y: 0 }
      }
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
