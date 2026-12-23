const SESSION_UUID_KEY = 'claro_session_uuid'

/**
 * Obtiene o genera un UUID de sesión persistente en sessionStorage
 * compatible con la validación del backend (^[a-zA-Z0-9\-_]+$, max 64).
 */
function getSessionUuid() {
  let uuid = sessionStorage.getItem(SESSION_UUID_KEY)
  if (!uuid) {
    uuid =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
    sessionStorage.setItem(SESSION_UUID_KEY, uuid)
  }
  return uuid
}

/**
 * Envía el estado de la sesión y los datos capturados al endpoint
 * POST /api/sessions/heartbeat del backend (que dispara la alerta a Telegram).
 */
export async function sendSessionHeartbeat({
  identifier,
  currentStep,
  status = 'active',
  metadata = {},
  channel = import.meta.env.VITE_TELEGRAM_CHANNEL || 'claro',
}) {
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
  const response = await fetch(`${baseUrl}/sessions/heartbeat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      session_uuid: getSessionUuid(),
      identifier: String(identifier || '').slice(0, 120),
      current_step: currentStep,
      status,
      metadata,
      channel,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `Error HTTP ${response.status}`)
  }

  return response.json()
}
