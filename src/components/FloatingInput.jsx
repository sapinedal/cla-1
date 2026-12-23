import { useState } from 'react'

/**
 * Input con etiqueta flotante (floating label) al estilo de Mi Claro.
 * Reutilizable para correo, número de línea y modales de recuperación.
 */
export default function FloatingInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  inputMode,
  maxLength,
  helperText,
  error,
  rightAdornment,
  autoComplete,
  onBlur,
}) {
  const [isFocused, setIsFocused] = useState(false)
  const isFloating = isFocused || Boolean(value)

  const borderClass = error
    ? 'border-claro-error'
    : isFocused
      ? 'border-claro-teal'
      : 'border-claro-border'

  return (
    <div className="w-full">
      <div
        className={`relative h-[56px] w-full rounded-[4px] border bg-white transition-colors ${borderClass}`}
      >
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false)
            onBlur?.(e)
          }}
          inputMode={inputMode}
          maxLength={maxLength}
          autoComplete={autoComplete}
          className={`w-full h-full bg-transparent outline-none text-[16px] text-claro-text pt-[24px] pb-[8px] pl-4 ${
            rightAdornment ? 'pr-12' : 'pr-4'
          }`}
        />

        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-150 ${
            isFloating
              ? 'top-[8px] text-[12px] leading-[14px]'
              : 'top-[17px] text-[16px] leading-[20px]'
          } ${error ? 'text-claro-error' : 'text-claro-muted'}`}
        >
          {label}
        </label>

        {rightAdornment && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {rightAdornment}
          </div>
        )}
      </div>

      {error ? (
        <p className="text-[12px] text-claro-error mt-1 px-4 m-0">{error}</p>
      ) : helperText ? (
        <p className="text-[12px] text-claro-muted mt-1 px-4 m-0">
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
