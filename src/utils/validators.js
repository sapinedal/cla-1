const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

/**
 * Filtra caracteres que no pertenecen a una dirección de correo electrónico
 * y evita más de un símbolo '@'.
 */
export function sanitizeEmailInput(value) {
  const cleaned = value.replace(/[^a-zA-Z0-9._%+-@]/g, '')
  const atIndex = cleaned.indexOf('@')
  if (atIndex === -1) return cleaned

  const localPart = cleaned.slice(0, atIndex + 1)
  const domainPart = cleaned.slice(atIndex + 1).replace(/@/g, '')
  return `${localPart}${domainPart}`
}

/**
 * Valida que el texto tenga estructura de correo electrónico válido.
 */
export function isValidEmail(value) {
  const trimmed = value.trim()
  if (!trimmed || trimmed.includes('..')) return false
  return EMAIL_REGEX.test(trimmed)
}

/**
 * Valida un número de línea argentino de 10 dígitos (código de área + número).
 */
export function isValidTenDigitLine(value) {
  return /^\d{10}$/.test(value)
}
