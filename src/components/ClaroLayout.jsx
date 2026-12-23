/**
 * Layout principal de Mi Claro Argentina.
 * Encapsula la barra superior roja, el área de tarjetas y el footer legal
 * para mantener consistencia visual en todas las vistas de autenticación.
 */
export default function ClaroLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-claro-bg">
      <header className="w-full h-[50px] bg-claro-red px-4 mb-3 flex items-center">
        <img
          src="/assets/logo-claro-blanco.svg"
          alt="Claro"
          className="w-[58px] h-[40px] object-contain select-none"
        />
      </header>

      <main className="flex-1 flex flex-col px-3">{children}</main>

      <footer className="w-full bg-claro-surface p-4 min-h-[60px] flex flex-col justify-center gap-0.5">
        <p className="text-[12px] leading-[1.4] text-claro-text m-0">
          Todos los derechos reservados, Claro 2026
        </p>
        <a
          href="https://www.claro.com.ar/personas/legal-regulatorio/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] leading-[1.4] text-claro-teal hover:underline w-fit"
        >
          Legal y Regulatorio
        </a>
      </footer>
    </div>
  )
}
