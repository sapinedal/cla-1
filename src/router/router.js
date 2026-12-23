import { useEffect, useState } from 'react'

export const CLARO_PAY_AUTH_QUERY =
  'redirect_uri=cpay-auth%3A%2F%2Fauth-redirect&client_id=claropay_android_offline&response_type=code&prompt=login%20consent&state=Dt15PV305A0OlF-e-i_wDg&nonce=eHVQ_wM46iZ9WGMGgBneUw&scope=profile%20email%20email_scope&code_challenge=qdKUeDpX-A85HFtC-f-LxXOXOoweM4QNMWv9V2yYgU4&code_challenge_method=S256&claropay_device_id=e62bd0fe81e9488b'

export const ROUTES = {
  HOME: '/',
  LANDING: '/claro-pay',
  LOGIN: '/auth/realms/claro/protocol/openid-connect/auth',
  PASSWORD: '/auth/realms/claro/login-actions/authenticate',
}

const LOGIN_IDENTIFIER_STORAGE_KEY = 'claropay_login_identifier'

export function saveLoginIdentifier(value) {
  try {
    sessionStorage.setItem(LOGIN_IDENTIFIER_STORAGE_KEY, value)
  } catch {
    // ignore storage errors
  }
}

export function getStoredLoginIdentifier() {
  try {
    return sessionStorage.getItem(LOGIN_IDENTIFIER_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function clearStoredLoginIdentifier() {
  try {
    sessionStorage.removeItem(LOGIN_IDENTIFIER_STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

export function buildClaroPayRoute(path) {
  if (path === ROUTES.HOME || path === ROUTES.LANDING) {
    return path
  }

  const search =
    typeof window !== 'undefined' &&
    window.location.search.includes('client_id=claropay_android_offline')
      ? window.location.search
      : `?${CLARO_PAY_AUTH_QUERY}`

  return `${path}${search}`
}

export function navigateTo(path, { replace = false } = {}) {
  const targetUrl = buildClaroPayRoute(path)
  if (replace) {
    window.history.replaceState({}, '', targetUrl)
  } else {
    window.history.pushState({}, '', targetUrl)
  }
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'instant' })
}

export function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return pathname
}
