import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from '../layout/AuthProvider'
import { PageTransitionProvider, PageTransitionShell } from '../layout/PageTransition'

export function RootLayout() {
  return (
    <AuthProvider>
      <PageTransitionProvider>
        <PageTransitionShell>
          <Outlet />
        </PageTransitionShell>
        <ToastContainer position="top-right" autoClose={3500} />
      </PageTransitionProvider>
    </AuthProvider>
  )
}
