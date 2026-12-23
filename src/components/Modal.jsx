import { useEffect } from 'react'

/**
 * Modal reutilizable con cierre por Escape, clic en backdrop o botón X.
 */
export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[440px] bg-claro-surface rounded-[6px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 cursor-pointer"
        >
          <img
            src="/assets/close-icon.svg"
            alt="Cerrar"
            className="w-5 h-5"
          />
        </button>

        {title && (
          <h2 className="text-[18px] font-bold text-claro-text pr-8 mb-3 m-0">
            {title}
          </h2>
        )}

        {children}
      </div>
    </div>
  )
}
