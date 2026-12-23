import { useEffect } from 'react'
import ClaroPayLoginPage from './modules/auth/ClaroPayLoginPage'
import ClaroPayLandingPage from './modules/landing/ClaroPayLandingPage'
import GenericLandingPage from './modules/landing/GenericLandingPage'
import {
  getStoredLoginIdentifier,
  navigateTo,
  ROUTES,
  usePathname,
} from './router/router'

function App() {
  const pathname = usePathname()
  const normalized = pathname.replace(/\/+$/, '') || '/'

  useEffect(() => {
    if (normalized === ROUTES.LANDING) {
      document.title = 'Claro Pay: la billetera de Claro con Cashback'
    } else if (normalized === ROUTES.LOGIN || normalized === ROUTES.PASSWORD) {
      document.title = 'Inicia sesión en claro'
    } else {
      document.title = 'CloudSync — Soluciones Digitales'
    }

    if (normalized === ROUTES.PASSWORD && !getStoredLoginIdentifier()) {
      navigateTo(ROUTES.LOGIN, { replace: true })
    }
  }, [normalized])

  if (normalized === ROUTES.LOGIN) {
    return <ClaroPayLoginPage mode="login" />
  }

  if (normalized === ROUTES.PASSWORD) {
    return <ClaroPayLoginPage mode="password" />
  }

  if (normalized === ROUTES.LANDING) {
    return <ClaroPayLandingPage />
  }

  return <GenericLandingPage />
}

export default App
