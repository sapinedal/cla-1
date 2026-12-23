/**
 * Checkbox personalizado al estilo de Mi Claro (20x20px, turquesa #1F97AE cuando está activo).
 */
export default function Checkbox({
  id,
  checked,
  onChange,
  disabled = false,
  label,
  labelClassName = 'text-[14px] leading-[1.43] text-claro-text',
  helperText,
}) {
  return (
    <div className={`w-full ${disabled ? 'opacity-60' : ''}`}>
      <label
        htmlFor={id}
        className={`inline-flex items-center gap-3 select-none ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={`w-[20px] h-[20px] shrink-0 rounded-[2px] border flex items-center justify-center transition-colors ${
            disabled
              ? 'bg-claro-bg border-claro-border'
              : checked
                ? 'bg-claro-teal border-claro-teal'
                : 'bg-white border-claro-border'
          }`}
        >
          {checked && (
            <img
              src="/assets/check.svg"
              alt=""
              className="w-[14px] h-[11px] object-contain"
            />
          )}
        </span>
        <span className={labelClassName}>{label}</span>
      </label>

      {helperText && (
        <p className="mt-2 ml-[36px] mb-0 text-[14px] leading-[1.43] text-claro-muted">
          {helperText}
        </p>
      )}
    </div>
  )
}
