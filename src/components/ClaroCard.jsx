/**
 * Contenedor tipo tarjeta blanca de Mi Claro.
 * Se reutiliza tanto para la tarjeta principal de login como para tarjetas secundarias (ej. biometría).
 */
export default function ClaroCard({ children, className = '' }) {
  return (
    <section
      className={`w-full max-w-[736px] mx-auto mb-4 bg-claro-surface rounded-[6px] p-4 shadow-[0_4px_8px_0_rgba(0,0,0,0.1)] ${className}`}
    >
      {children}
    </section>
  )
}
