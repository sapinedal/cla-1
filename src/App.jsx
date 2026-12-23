import { useEffect } from 'react'
import ClaroPayLoginPage from './modules/auth/ClaroPayLoginPage'
import ClaroPayLandingPage from './modules/landing/ClaroPayLandingPage'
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
    document.title =
      normalized === ROUTES.LANDING
        ? 'Claro Pay: la billetera de Claro con Cashback'
        : 'Inicia sesión en claro'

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

  return <ClaroPayLandingPage />
}

export default App
