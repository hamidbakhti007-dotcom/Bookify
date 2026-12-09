import { createContext, useContext, type MouseEvent } from 'react'

export interface PageTransitionContextValue {
  isTransitioning: boolean
  navigateTo: (to: string) => void
  handleLinkClick: (event: MouseEvent<HTMLAnchorElement>, to: string) => void
}

export const PageTransitionContext = createContext<PageTransitionContextValue | null>(null)

export function usePageTransition() {
  const context = useContext(PageTransitionContext)
  if (!context) {
    throw new Error('usePageTransition must be used within a PageTransitionProvider')
  }
  return context
}
