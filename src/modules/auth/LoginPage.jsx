import { useEffect, useState } from 'react'
import Checkbox from '../../components/Checkbox'
import ClaroCard from '../../components/ClaroCard'
import ClaroLayout from '../../components/ClaroLayout'
import FloatingInput from '../../components/FloatingInput'
import Modal from '../../components/Modal'
import {
  clearStoredLoginEmail,
  getStoredLoginEmail,
  navigateTo,
  ROUTES,
  saveLoginEmail,
} from '../../router/router'
import {
  isValidEmail,
  isValidTenDigitLine,
  sanitizeEmailInput,
} from '../../utils/validators'

const CLARO_PORTAL_URL = 'https://m-miclaro.claro.com.ar/home'

export default function LoginPage({ mode = 'email' }) {
  const [email, setEmail] = useState(() => getStoredLoginEmail())
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [lineNumber, setLineNumber] = useState('')
  const [error, setError] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [isCellularInfoOpen, setIsCellularInfoOpen] = useState(false)

  useEffect(() => {
    setError('')
    setStatusMessage('')
    if (mode !== 'password') {
      setPassword('')
      setShowPassword(false)
    }
  }, [mode])

  const handleModeSwitch = (targetRoute) => {
    if (targetRoute === ROUTES.HOME) {
      clearStoredLoginEmail()
    }
    navigateTo(targetRoute)
  }

  const handleNumericChange = (setter, clearError) => (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 10)
    setter(digitsOnly)
    if (clearError) clearError('')
    setStatusMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatusMessage('')

    if (mode === 'email') {
      const trimmed = email.trim()
      if (!isValidEmail(trimmed)) {
        setError('Ingresá un e-mail válido (ej: nombre@dominio.com).')
        return
      }
      setEmail(trimmed)
      saveLoginEmail(trimmed)
      navigateTo(ROUTES.PASSWORD)
      return
    }

    if (mode === 'password') {
      if (!password) {
        setError('Ingresá tu contraseña.')
        return
      }
      setError('')
      setStatusMessage(`Ingresando a Mi Claro como ${email}...`)
      return
    }

    if (!isValidTenDigitLine(lineNumber)) {
      setError('Ingresá un número de línea válido de 10 dígitos.')
      return
    }
    setError('')
    setStatusMessage(
      `Te enviaremos un PIN por SMS a la línea ${lineNumber} para ingresar.`,
    )
  }

  return (
    <ClaroLayout>
      <ClaroCard>
        {mode !== 'password' ? (
          <>
            <header className="text-center">
              {mode === 'email' && (
                <img
                  src="/assets/logo-ingreso.png"
                  alt="Ingresá a Claro"
                  className="w-[160px] h-[160px] mx-auto mb-2 object-contain select-none"
                />
              )}
              <h1 className="text-[18.4px] font-bold text-claro-text m-0 mb-2">
                {mode === 'email'
                  ? 'Ingresá a Claro'
                  : 'Versión limitada con código'}
              </h1>
            </header>

            <p className="text-[16px] font-light text-claro-text text-center mb-4 mt-0">
              {mode === 'email'
                ? 'Con tu usuario podés acceder a todos los canales digitales y servicios'
                : 'Te enviaremos un PIN cada vez que ingreses y podrás ver solo una línea móvil'}
            </p>
          </>
        ) : (
          <div className="text-center">
            <p className="text-[16px] text-claro-text mt-0 mb-4">
              Ingresá la contraseña de{' '}
              <span className="font-bold">{email}</span>
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {mode === 'email' && (
            <>
              <FloatingInput
                id="username"
                label="E-mail"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  const sanitized = sanitizeEmailInput(e.target.value)
                  setEmail(sanitized)
                  setError('')
                  setStatusMessage('')
                }}
                onBlur={() => {
                  if (email && !isValidEmail(email)) {
                    setError(
                      'Ingresá un e-mail válido (ej: nombre@dominio.com).',
                    )
                  }
                }}
                error={error}
              />

              <div className="mt-1 mx-4 mb-4">
                <a
                  href={CLARO_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-claro-teal hover:underline"
                >
                  Olvidé mi e-mail
                </a>
              </div>
            </>
          )}

          {mode === 'password' && (
            <>
              <FloatingInput
                id="password"
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError('')
                  setStatusMessage('')
                }}
                error={error}
                rightAdornment={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? 'Ocultar contraseña'
                        : 'Mostrar contraseña'
                    }
                    className="p-2 opacity-70 hover:opacity-100 cursor-pointer bg-transparent border-0 flex items-center justify-center"
                  >
                    <img
                      src={
                        showPassword
                          ? '/assets/visibility_off.svg'
                          : '/assets/visibility.svg'
                      }
                      alt=""
                      className="w-6 h-6"
                    />
                  </button>
                }
              />

              <div className="mt-2 px-4 mb-4">
                <a
                  href={CLARO_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-claro-teal hover:underline"
                >
                  Olvidé mi contraseña
                </a>
              </div>

              <div className="mb-2">
                <Checkbox
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  label="Mantenerme conectado"
                />
              </div>
            </>
          )}

          {mode === 'one-time' && (
            <div className="mb-4">
              <FloatingInput
                id="cellular"
                label="Número de línea"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={lineNumber}
                onChange={handleNumericChange(setLineNumber, setError)}
                helperText="Código de área + línea (10 dígitos). Ej: 3382404505"
                error={error}
                rightAdornment={
                  <button
                    type="button"
                    onClick={() => setIsCellularInfoOpen(true)}
                    aria-label="Información sobre número de línea"
                    className="p-1 rounded-full hover:bg-black/5 cursor-pointer bg-transparent border-0 flex items-center justify-center"
                  >
                    <img
                      src="/assets/info-icon.svg"
                      alt="Información"
                      className="w-5 h-5"
                    />
                  </button>
                }
              />
            </div>
          )}

          {statusMessage && (
            <div
              role="status"
              className="mb-4 rounded-[4px] border border-claro-teal/40 bg-claro-teal/10 px-4 py-2.5 text-[14px] text-claro-text text-center"
            >
              {statusMessage}
            </div>
          )}

          <div className="flex flex-col items-center gap-4 mt-5">
            <button
              type="submit"
              className="w-full max-w-[336px] h-[39px] rounded-[20px] bg-claro-red hover:bg-claro-red-hover text-white text-[16px] font-normal border-0 cursor-pointer transition-colors"
            >
              {mode === 'password' ? 'Ingresar' : 'Continuar'}
            </button>

            {mode === 'email' ? (
              <>
                <a
                  href={CLARO_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-[336px] h-[40px] rounded-[20px] border border-claro-teal text-claro-teal hover:bg-claro-teal/5 text-[16px] font-normal flex items-center justify-center no-underline transition-colors"
                >
                  Crear tu usuario Claro
                </a>

                <button
                  type="button"
                  onClick={() => handleModeSwitch(ROUTES.ONE_TIME)}
                  className="w-full max-w-[336px] h-[39px] text-claro-teal hover:underline text-[16px] font-normal bg-transparent border-0 cursor-pointer"
                >
                  Ingreso por única vez
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleModeSwitch(ROUTES.HOME)}
                className="w-full max-w-[336px] h-[39px] text-claro-teal hover:underline text-[16px] font-normal bg-transparent border-0 cursor-pointer"
              >
                Volver
              </button>
            )}
          </div>
        </form>

        {mode === 'one-time' && (
          <>
            <hr className="my-6 border-0 border-t border-claro-border" />
            <div className="text-center">
              <h2 className="text-[18.4px] font-bold text-claro-text m-0 mb-2">
                Creá tu usuario Claro
              </h2>
              <p className="text-[16px] font-light text-claro-text mb-4 mt-0">
                Podrás acceder a todos los canales digitales y asociar tus
                servicios en Mi Claro
              </p>
              <div className="flex justify-center">
                <a
                  href={CLARO_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-[336px] h-[40px] rounded-[20px] border border-claro-teal text-claro-teal hover:bg-claro-teal/5 text-[16px] font-normal flex items-center justify-center no-underline transition-colors"
                >
                  Crear tu usuario Claro
                </a>
              </div>
            </div>
          </>
        )}
      </ClaroCard>

      {mode === 'password' && (
        <ClaroCard className="pointer-events-none select-none">
          <Checkbox
            id="addNewPasskey"
            checked={false}
            disabled
            onChange={() => {}}
            label="Generá un nuevo acceso biométrico"
            labelClassName="text-[18px] leading-[1.5] text-claro-text"
            helperText="La próxima vez que ingreses hacelo con huella digital o reconocimiento facial."
          />
        </ClaroCard>
      )}

      {/* Modal: Información de línea móvil */}
      <Modal
        isOpen={isCellularInfoOpen}
        onClose={() => setIsCellularInfoOpen(false)}
        title="Código de área + número de línea"
      >
        <p className="text-[15px] leading-[1.5] text-claro-text m-0">
          Sólo podés ingresar números de telefonía móvil. Si tenés servicio de
          Internet, telefonía fija o televisión, ingresá con tu e-mail
        </p>
      </Modal>
    </ClaroLayout>
  )
}
