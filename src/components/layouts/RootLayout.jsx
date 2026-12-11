import { Outlet } from 'react-router-dom'
import { AuthProvider } from '../layout/AuthProvider'
import { PageTransitionProvider, PageTransitionShell } from '../layout/PageTransition'

export function RootLayout() {
  return (
    <AuthProvider>
      <PageTransitionProvider>
        <PageTransitionShell>
          <Outlet />
        </PageTransitionShell>
      </PageTransitionProvider>
    </AuthProvider>
  )
}
