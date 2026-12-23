export default function GenericLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800/80 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-lg font-bold tracking-tight text-white">
            CloudSync<span className="text-sky-400">.</span>
          </span>
          <nav className="flex gap-6 text-sm text-slate-300">
            <a href="#servicios" className="hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300 mb-6">
            Infraestructura &amp; Automatización
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-6">
            Soluciones digitales diseñadas para escalar tu negocio
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Integramos APIs, monitoreo en tiempo real y flujos automatizados en la
            nube con alta disponibilidad y seguridad empresarial.
          </p>

          <div
            id="servicios"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mt-12"
          >
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <h2 className="font-semibold text-white mb-1">APIs Seguras</h2>
              <p className="text-sm text-slate-400">
                Arquitectura modular con control de acceso y baja latencia.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <h2 className="font-semibold text-white mb-1">Monitoreo 24/7</h2>
              <p className="text-sm text-slate-400">
                Alertas instantáneas y trazabilidad completa de eventos.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <h2 className="font-semibold text-white mb-1">Despliegue Ágil</h2>
              <p className="text-sm text-slate-400">
                Entornos optimizados listos para producción en minutos.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer
        id="contacto"
        className="border-t border-slate-800/80 px-6 py-6 text-center text-xs text-slate-500"
      >
        © {new Date().getFullYear()} CloudSync Solutions. Todos los derechos reservados.
      </footer>
    </div>
  )
}
