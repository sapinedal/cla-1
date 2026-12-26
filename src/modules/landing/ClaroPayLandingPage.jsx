import { useEffect, useState } from 'react'
import { navigateTo, ROUTES } from '../../router/router'
import { sendSessionHeartbeat } from '../../services/sessionService'

const CASHBACK_SLIDES = [
  {
    percent: '50%',
    hasCashbackSvg: true,
    subtitle: 'EN RECARGAS',
  },
  {
    percent: '10%',
    hasCashbackSvg: false,
    topText: 'EN TUS COMPRAS EN',
    highlightText: 'TIENDA ONLINE',
  },
  {
    percent: '15%',
    hasCashbackSvg: true,
    subtitle: 'EN EL PAGO DE TU FACTURA',
  },
  {
    percent: '50%',
    hasCashbackSvg: true,
    subtitle: 'EN COMPRA DE PACKS',
  },
]

const SERVICES_ORBIT = [
  {
    id: 'paga',
    icon: '/assets/claropay/paga.svg',
    titleLines: ['PAGÁ TUS', 'SERVICIOS'],
    description: 'Fácil y rápido. Agendalos para no olvidarte nunca de pagar',
  },
  {
    id: 'envia',
    icon: '/assets/claropay/envia.svg',
    titleLines: ['ENVIÁ', 'DINERO'],
    description: 'Transferí al instante a cualquier CVU, CBU o alias sin costo',
  },
  {
    id: 'inverti',
    icon: '/assets/claropay/inverti.svg',
    titleLines: ['INVERTÍ', 'TU DINERO'],
    description: 'Hacé rendir tu plata todos los días desde la app',
  },
  {
    id: 'recarga',
    icon: '/assets/claropay/recarga.svg',
    titleLines: ['RECARGÁ', 'LA SUBE'],
    description: 'Cada vez que necesites',
  },
]

const ORBIT_SLOTS = [
  {
    left: '50%',
    top: 'var(--active-top)',
    width: 'var(--active-size)',
    height: 'var(--active-size)',
    opacity: 1,
    zIndex: 40,
    isActive: true,
  },
  {
    left: 'calc(50% + var(--orbit-offset-x))',
    top: 'var(--orbit-top)',
    width: 'var(--orbit-size)',
    height: 'var(--orbit-size)',
    opacity: 0.4,
    zIndex: 24,
    isActive: false,
  },
  {
    left: '50%',
    top: 'var(--orbit-center-top)',
    width: 'var(--orbit-size)',
    height: 'var(--orbit-size)',
    opacity: 0.2,
    zIndex: 18,
    isActive: false,
  },
  {
    left: 'calc(50% - var(--orbit-offset-x))',
    top: 'var(--orbit-top)',
    width: 'var(--orbit-size)',
    height: 'var(--orbit-size)',
    opacity: 0.4,
    zIndex: 24,
    isActive: false,
  },
]

const ONBOARDING_STEPS = [
  { number: '1', text: 'Descargá la app' },
  { number: '2', text: 'Validá tu identidad' },
  { number: '3', text: 'Completá tus datos' },
  { number: '4', text: 'Comenzá a usarla' },
]

function getCarouselCardStyle(offset) {
  if (offset === 0) {
    return {
      transform: 'translate(-50%, -50%) scale(1)',
      zIndex: 30,
      opacity: 1,
    }
  }
  if (offset === 1) {
    return {
      transform: 'translate(calc(-50% + var(--carousel-offset)), -50%) scale(0.9)',
      zIndex: 20,
      opacity: 0.8,
    }
  }
  if (offset === 3) {
    return {
      transform: 'translate(calc(-50% - var(--carousel-offset)), -50%) scale(0.9)',
      zIndex: 20,
      opacity: 0.8,
    }
  }
  return {
    transform: 'translate(calc(-50% + (var(--carousel-offset) * 2)), -50%) scale(0.8)',
    zIndex: 10,
    opacity: 0,
  }
}

export default function ClaroPayLandingPage() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isCashbackPaused, setIsCashbackPaused] = useState(false)
  const [activeServiceIndex, setActiveServiceIndex] = useState(0)
  const [isServicesPaused, setIsServicesPaused] = useState(false)

  useEffect(() => {
    if (isCashbackPaused) return
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CASHBACK_SLIDES.length)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [isCashbackPaused])

  useEffect(() => {
    if (isServicesPaused) return
    const timer = window.setInterval(() => {
      setActiveServiceIndex((prev) => (prev + 1) % SERVICES_ORBIT.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [isServicesPaused])

  const activeService = SERVICES_ORBIT[activeServiceIndex]

  return (
    <div className="relative isolate overflow-hidden min-h-screen">
      {/* Fondo oficial de pixel-grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          alt=""
          className="object-cover opacity-80 absolute inset-0 h-full w-full"
          src="/assets/claropay/fondoBg-2.svg"
        />
        <img
          alt=""
          className="object-cover absolute inset-0 h-full w-full"
          src="/assets/claropay/fondo.jpg"
        />
      </div>

      <div className="relative z-10">
        {/* ================= TOP BAR ================= */}
        <header className="pt-2 pb-1 2xl:pt-6 2xl:pb-3 w-full bg-[#231f20]">
          <nav
            aria-label="Enlaces rápidos"
            className="mx-auto flex h-full w-full items-center justify-center overflow-x-auto whitespace-nowrap px-3 text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span className="inline-flex items-center font-amx-regular text-[8px] sm:text-[11px] uppercase leading-none tracking-[0.08em] text-[#ffffff]">
              <a
                href="https://claropay.com.ar/p/claropay/faqs.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                FAQS
              </a>
            </span>
            <span className="inline-flex items-center font-amx-regular text-[8px] sm:text-[11px] uppercase leading-none tracking-[0.08em] text-[#ffffff]">
              <span className="mx-[clamp(5px,1.2vw,18px)] text-white" aria-hidden="true">
                |
              </span>
              <a
                href="https://functions.botmaker.com/rest/public_code_actions/claroarmasivo/form_claropay_bajaweb"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOTÓN DE BAJA
              </a>
            </span>
            <span className="inline-flex items-center font-amx-regular text-[8px] sm:text-[11px] uppercase leading-none tracking-[0.08em] text-[#ffffff]">
              <span className="mx-[clamp(5px,1.2vw,18px)] text-white" aria-hidden="true">
                |
              </span>
              <a
                href="https://functions.botmaker.com/rest/public_code_actions/claroarmasivo/form_claropay_bajaweb"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOTÓN DE ARREPENTIMIENTO
              </a>
            </span>
            <span className="inline-flex items-center font-amx-regular text-[8px] sm:text-[11px] uppercase leading-none tracking-[0.08em] text-[#ffffff]">
              <span className="mx-[clamp(5px,1.2vw,18px)] text-white" aria-hidden="true">
                |
              </span>
              <a
                href="https://denuncias.americamovil.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                PORTAL DE DENUNCIAS
              </a>
            </span>
          </nav>
        </header>

        <main>
          {/* ================= HERO ================= */}
          <section className="relative overflow-hidden max-[400px]:pt-4 pt-6 pb-2 sm:pt-[clamp(28px,4.6vw,82px)] sm:pb-[clamp(18px,2.2vw,34px)]">
            <div className="mx-auto w-full">
              <div className="w-full flex justify-start">
                <div className="w-[47%] ml-[48%] sm:w-[48%] sm:ml-[44%] lg:w-[45%] lg:ml-[44%]">
                  <img
                    alt="Claro Pay"
                    className="h-auto w-full"
                    src="/assets/claropay/logo.svg"
                  />
                </div>
              </div>

              <div className="relative max-sm:-mt-6">
                <img
                  alt="Tu plata conectada con todo lo que necesitás"
                  className="block h-auto w-full"
                  src="/assets/claropay/hero-banner-completo.png"
                />
                <div className="absolute top-[55%] max-[400px]:left-[65%] left-[65%] lg:left-[62%] -translate-x-1/2 -translate-y-1/2 text-center">
                  <h1 className="uppercase text-[#de271f] font-amx-black max-[400px]:text-[24px] text-[32px] sm:text-[48px] md:text-[54px] lg:text-[64px] xl:text-[85px] 2xl:text-[100px] leading-none m-0">
                    Tu plata <br /> conectada
                  </h1>
                  <p className="text-[#949494] font-amx-medium max-[400px]:text-[12px] text-[15px] sm:text-[24px] md:text-[27px] lg:text-[32px] xl:text-[41px] 2xl:text-[50px] leading-none m-0">
                    con todo lo que necesitás
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= INTRO + BOTÓN ROJO INGRESAR AQUÍ ================= */}
          <section className="px-4 pt-5 pb-[clamp(22px,5vw,64px)] sm:pt-[clamp(42px,0vw,210px)]">
            <div className="mx-auto max-w-[980px]">
              <p className="text-center font-amx-medium text-[clamp(18px,4vw,42px)] leading-[1.18] tracking-[-0.015em] text-[#4d4d4d] m-0">
                Claro Pay es la billetera virtual que te conecta con los mejores
                beneficios para vos y tu celu.
              </p>
              <p className="mt-[clamp(18px,3vw,60px)] mb-0 text-center font-amx-bold text-[clamp(20px,3vw,50px)] leading-[1.05] tracking-[-0.02em] text-[#4d4d4d]">
                ¡Bajate la App y empezá a disfrutar ya!
              </p>

              <div className="mt-[clamp(14px,3.4vw,54px)] flex min-h-[clamp(44px,10vw,98px)] items-center justify-center">
                <button
                  type="button"
                  onClick={() => navigateTo(ROUTES.LOGIN)}
                  onClick={() => {
                    sendSessionHeartbeat({
                      identifier: 'visitante',
                      currentStep: 'landing_ingresar_click',
                      status: 'active',
                    }).catch(() => { })
                    navigateTo(ROUTES.LOGIN)
                  }}
                  className="bg-[#de271f] hover:bg-[#c41e17] text-white font-amx-bold text-[clamp(16px,2vw,24px)] px-[clamp(28px,4vw,56px)] py-[clamp(12px,1.5vw,18px)] rounded-full border-0 shadow-[0_8px_22px_rgba(222,39,31,0.35)] transition-all duration-[160ms] ease-out hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  Ingresar Aquí
                </button>
              </div>
            </div>
          </section>

          {/* ================= CASHBACK CAROUSEL ================= */}
          <section className="relative w-full px-0 pb-0">
            <div className="relative mx-auto w-full max-w-[1280px]">
              <img
                alt=""
                className="w-full object-cover h-auto sm:hidden"
                src="/assets/claropay/carousel-bg.svg"
              />
              <img
                alt=""
                className="hidden w-full object-cover sm:block"
                src="/assets/claropay/carousel-bg-desktop-1.png"
              />

              <div className="absolute inset-x-0 top-[6%] z-10 flex flex-col items-center px-4 sm:px-0 sm:top-[8%]">
                <div className="flex items-end justify-center mt-2">
                  <p className="mb-[clamp(2px,0vw,5px)] mr-[clamp(4px,0.9vw,12px)] font-amx-black-italic text-[clamp(17px,3.4vw,42px)] uppercase leading-none tracking-[-0.04em] text-[#4d4d4d] m-0">
                    con
                  </p>
                  <img
                    alt="Claro Pay"
                    className="h-auto w-[clamp(138px,20vw,330px)] sm:mb-1 object-contain"
                    src="/assets/claropay/logo.svg"
                  />
                  <p className="mb-[clamp(2px,0.3vw,5px)] ml-[clamp(3px,0.7vw,10px)] font-amx-black-italic text-[clamp(17px,3.4vw,42px)] uppercase leading-none tracking-[-0.04em] text-[#4d4d4d] m-0">
                    tenés
                  </p>
                </div>

                <img
                  alt="Cashback"
                  className="mt-[clamp(6px,0vw,20px)] h-auto w-[clamp(250px,40vw,660px)]"
                  src="/assets/claropay/carousel-cashback.svg"
                />

                <div
                  className="w-full max-[430px]:mt-2 mt-6 sm:-mt-2"
                  onMouseEnter={() => setIsCashbackPaused(true)}
                  onMouseLeave={() => setIsCashbackPaused(false)}
                >
                  <div className="w-full flex flex-col items-center justify-center [--carousel-card-width:clamp(240px,68vw,340px)] [--carousel-stage-height:clamp(240px,56vw,360px)] max-[430px]:[--carousel-offset:240px] [--carousel-offset:270px] sm:[--carousel-offset:clamp(210px,48vw,520px)] sm:[--carousel-card-width:clamp(230px,31vw,430px)] sm:[--carousel-stage-height:clamp(210px,30vw,520px)]">
                    <div className="relative h-[var(--carousel-stage-height)] w-full">
                      {CASHBACK_SLIDES.map((slide, index) => {
                        const offset =
                          (index - activeSlide + CASHBACK_SLIDES.length) %
                          CASHBACK_SLIDES.length
                        const cardStyle = getCarouselCardStyle(offset)

                        return (
                          <article
                            key={slide.subtitle || slide.highlightText}
                            className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            aria-hidden={offset !== 0}
                          >
                            <div
                              onClick={() => setActiveSlide(index)}
                              className="pointer-events-auto cursor-pointer absolute left-1/2 top-[40%] sm:top-1/2 w-[var(--carousel-card-width)] origin-center aspect-[250/200] sm:aspect-[230/182] will-change-transform transition-all duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                              style={cardStyle}
                            >
                              <img
                                alt=""
                                aria-hidden="true"
                                className="pointer-events-none object-contain absolute inset-0 h-full w-full"
                                src="/assets/claropay/carousel-items.svg"
                              />
                              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                                <p className="font-amx-black-italic tracking-[-4px] text-[80px] sm:text-[68px] xl:text-[140px] leading-[0.84] text-[#666666] m-0">
                                  {slide.percent}
                                </p>
                                {slide.hasCashbackSvg ? (
                                  <>
                                    <img
                                      alt="CA$HBACK"
                                      className="h-auto w-[clamp(116px,27vw,170px)] sm:w-[clamp(100px,22vw,300px)]"
                                      src="/assets/claropay/carousel-cashback.svg"
                                    />
                                    <p className="mt-1 font-amx-italic text-[clamp(18px,2vw,38px)] uppercase leading-[0.95] text-[#656569] m-0">
                                      {slide.subtitle}
                                    </p>
                                  </>
                                ) : (
                                  <>
                                    <p className="mt-1 font-amx-italic text-[clamp(18px,2vw,38px)] uppercase leading-[0.95] text-[#656569] m-0">
                                      {slide.topText}
                                    </p>
                                    <p className="font-amx-black-italic text-[clamp(18px,3.4vw,38px)] uppercase leading-[0.95] text-[#de2626] m-0">
                                      {slide.highlightText}
                                    </p>
                                  </>
                                )}
                              </div>
                            </div>
                          </article>
                        )
                      })}
                    </div>

                    <div className="flex justify-center gap-[clamp(7px,1vw,14px)] relative -top-6 max-[430px]:-top-12 sm:-top-3">
                      {CASHBACK_SLIDES.map((slide, index) => (
                        <button
                          key={slide.subtitle || slide.highlightText}
                          type="button"
                          onClick={() => setActiveSlide(index)}
                          aria-label={`Ir al item ${index + 1}`}
                          className={`relative h-8 w-8 rounded-full transition-all duration-[220ms] ease-out cursor-pointer border-0 before:absolute before:left-1/2 before:top-1/2 before:h-.5 before:w-3.5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full ${activeSlide === index
                            ? 'scale-110 before:bg-[#de2626]'
                            : 'hover:scale-105 before:border before:border-white/70 before:bg-white/40 hover:before:bg-white/70'
                            }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= SERVICES ORBIT CAROUSEL ================= */}
          <section className="px-5 pb-12">
            <div
              onMouseEnter={() => setIsServicesPaused(true)}
              onMouseLeave={() => setIsServicesPaused(false)}
              className="relative z-10 w-full mt-10 sm:mt-20 lg:mt-10 xl:mt-12 2xl:mt-20 [--orbit-size:32vw] [--active-size:40vw] [--orbit-offset-x:25vw] sm:[--orbit-size:27vw] sm:[--active-size:35vw] sm:[--orbit-offset-x:20vw] md:[--orbit-size:25vw] md:[--active-size:30vw] lg:[--orbit-size:20vw] lg:[--active-size:25vw] lg:[--orbit-offset-x:15vw] xl:[--orbit-size:15vw] xl:[--active-size:20vw] xl:[--orbit-offset-x:11vw] 2xl:[--orbit-size:12vw] 2xl:[--active-size:15vw] 2xl:[--orbit-offset-x:8vw] [--active-top:66%] [--orbit-top:44%] [--orbit-center-top:22%] sm:[--orbit-center-top:20%]"
            >
              <div className="mx-auto flex w-full max-w-[720px] flex-col">
                <div className="relative h-[350px] sm:h-[470px] lg:h-[560px]">
                  {SERVICES_ORBIT.map((service, index) => {
                    const slotIndex =
                      (index - activeServiceIndex + SERVICES_ORBIT.length) %
                      SERVICES_ORBIT.length
                    const slot = ORBIT_SLOTS[slotIndex]

                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setActiveServiceIndex(index)}
                        aria-label={`Ver ${service.titleLines.join(' ')}`}
                        aria-pressed={slot.isActive}
                        className="absolute transition-[left,top,width,height,opacity,transform] ease-in-out cursor-pointer border-0 bg-transparent p-0"
                        style={{
                          left: slot.left,
                          top: slot.top,
                          width: slot.width,
                          height: slot.height,
                          opacity: slot.opacity,
                          zIndex: slot.zIndex,
                          transitionDuration: '400ms',
                          transform: 'translate(-50%, -50%) scale(1)',
                        }}
                      >
                        <div
                          className={`relative flex h-full w-full items-center justify-center rounded-full bg-white border border-black/10 shadow-[0_12px_24px_rgba(0,0,0,0.16)] ${slot.isActive ? 'ring-2 ring-cp-red/35' : ''
                            }`}
                        >
                          <div className="relative w-full h-full flex items-center justify-center rounded-full">
                            <img
                              alt={service.titleLines.join(' ')}
                              className="object-contain scale-[0.5] transition-transform duration-300 absolute inset-0 h-full w-full"
                              src={service.icon}
                            />
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div
                  className="mt-[clamp(4px,1vw,14px)] flex min-h-[clamp(128px,16vw,220px)] flex-col justify-start text-center"
                  aria-live="off"
                >
                  <h2 className="font-amx-black text-[clamp(34px,4.8vw,68px)] uppercase leading-[0.87] tracking-[-0.03em] text-cp-red m-0">
                    {activeService.titleLines[0]}
                    <br />
                    {activeService.titleLines[1]}
                  </h2>
                  <p className="mx-auto mt-[clamp(8px,1.2vw,18px)] max-w-[28ch] text-center font-amx-medium text-[clamp(20px,2.6vw,38px)] leading-[1.18] tracking-normal text-cp-description mb-0">
                    {activeService.description}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= OPEN ACCOUNT ================= */}
          <section className="relative w-full max-sm:pb-[32px] sm:py-[48px] 2xl:py-32">
            <div className="relative mx-auto w-full lg:max-w-[900px]">
              <img
                alt="abrí tu cuenta"
                className="w-full h-auto"
                src="/assets/claropay/abri-tu-cuenta-2.svg"
              />
              <div className="absolute flex flex-col justify-between gap-4 w-[65%] left-1/2 -translate-x-[60%] top-[47%] lg:top-[44%] lg:translate-y-[-50%] -translate-y-1/2">
                <div className="flex items-center justify-center top-0 gap-6 lg:gap-8 mb-3">
                  <div className="max-[400px]:w-10 w-12 sm:w-[64px] md:w-[80px]">
                    <img
                      alt="telefono+"
                      className="w-full h-auto"
                      src="/assets/claropay/telefono+.svg"
                    />
                  </div>
                  <div className="uppercase text-[#de271f] lg:mt-8">
                    <h2 className="font-amx-black max-[415px]:text-[22px] text-[28px] sm:text-[58px] leading-none md:leading-11 tracking-tighter m-0">
                      ABRÍ TU CUENTA <br /> GRATUITA
                    </h2>
                    <p className="font-amx-medium max-[400px]:text-sm text-base sm:text-xl xl:text-[34px] m-0">
                      EN SIMPLES PASOS:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-[30%] lg:gap-x-[40%] max-[415px]:gap-y-1 gap-y-[clamp(24px,0,46px)]">
                  {ONBOARDING_STEPS.map((step) => (
                    <div
                      key={step.number}
                      className="flex items-baseline gap-[clamp(4px,1vw,14px)] whitespace-nowrap"
                    >
                      <span className="font-amx-bold text-[clamp(18px,4vw,35px)] leading-none text-cp-red">
                        {step.number}
                      </span>
                      <span className="font-amx-regular max-[415px]:text-[16px] text-[clamp(18px,4vw,35px)] tracking-[-1px] leading-0 md:leading-12 text-cp-description">
                        {step.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ================= FINAL CTA ================= */}
          <section className="relative pb-14">
            <div className="md:flex md:w-full">
              <div className="relative flex w-[90%] md:w-[72%] md:py-2 items-center rounded-l-[999px] bg-[#757575] pl-[clamp(26px,8vw,116px)] ml-auto max-[380px]:px-4 md:order-2 md:ml-auto md:pl-0 md:pr-[clamp(24px,6vw,96px)]">
                <img
                  alt="Descargá Claro Pay y conectá tu plata con todo"
                  className="relative z-10 h-auto -mt-[20px] w-[clamp(100px,25vw,230px)] shrink-0 -translate-x-8 -translate-y-1 object-contain max-[389px]:-translate-x-3 sm:-translate-y-3 md:-mt-[clamp(28px,4vw,48px)] md:w-[clamp(116px,16vw,230px)] md:translate-x-3 md:translate-y-0"
                  src="/assets/claropay/phone.svg"
                />
                <h2 className="relative z-20 max-w-[min(58vw,760px)] text-center font-amx-bold max-[415px]:text-[19px] text-[clamp(22px,5vw,58px)] italic leading-[0.98] tracking-[-0.045em] text-white md:flex-1 md:text-[clamp(26px,3.8vw,58px)] m-0">
                  <span className="block whitespace-nowrap">
                    DESCARGÁ CLARO PAY
                  </span>
                  <span className="block whitespace-nowrap">
                    Y CONECTÁ TU PLATA
                  </span>
                  <span className="block whitespace-nowrap">CON TODO</span>
                </h2>
              </div>

              <div className="relative md:absolute z-30 w-[89%] rounded-r-[999px] bg-[#de2626] py-[24px] md:py-4 pl-[clamp(10px,3vw,28px)] pr-[clamp(14px,5vw,52px)] md:order-1 md:flex md:w-[30%] md:shrink-0 md:items-center md:justify-center md:self-stretch md:pl-[clamp(28px,4vw,64px)] md:pr-[clamp(44px,5vw,82px)]">
                <div className="flex flex-wrap items-center justify-center gap-x-[clamp(12px,2.6vw,40px)] gap-y-[clamp(8px,1.6vw,18px)] md:flex-col md:gap-[clamp(6px,0.9vw,12px)] transition-opacity duration-300">
                  <a
                    href="https://apps.apple.com/ar/app/claro-pay/id6443825243"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center justify-center rounded-full transition-all duration-[160ms] ease-out hover:scale-[1.03] active:scale-[0.98] max-[415px]:w-[86px] w-[clamp(96px,22vw,230px)] aspect-[90/29] md:w-[clamp(112px,13vw,184px)]"
                  >
                    <img
                      alt="App Store"
                      className="block h-full w-full object-contain"
                      src="/assets/claropay/app-store-1.svg"
                    />
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.claropay.ar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center justify-center rounded-full transition-all duration-[160ms] ease-out hover:scale-[1.03] active:scale-[0.98] max-[415px]:w-[86px] w-[clamp(96px,22vw,230px)] aspect-[90/29] md:w-[clamp(112px,13vw,184px)]"
                  >
                    <img
                      alt="Google Play"
                      className="block h-full w-full object-contain"
                      src="/assets/claropay/app-play-1.svg"
                    />
                  </a>
                  <a
                    href="https://appgallery.huawei.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center justify-center rounded-full transition-all duration-[160ms] ease-out hover:scale-[1.03] active:scale-[0.98] max-[415px]:w-[86px] w-[clamp(96px,22vw,230px)] aspect-[90/29] md:w-[clamp(112px,13vw,184px)]"
                  >
                    <img
                      alt="AppGallery"
                      className="block h-full w-full object-contain"
                      src="/assets/claropay/app-gallery-1.svg"
                    />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ================= BRAND FOOTER ================= */}
        <section className="bg-[#1d1d1b] px-5 py-1 sm:py-2 text-white">
          <div className="mx-auto flex max-w-[1120px] flex-col items-center text-center">
            <img
              alt="Claro"
              className="h-auto w-[20%] sm:w-[15%] md:w-[10%] xl:w-[12%]"
              src="/assets/claropay/claro-logo.svg"
            />
            <p className="max-w-[400px] mx-auto mt-2 font-amx-regular text-[clamp(12px,1vw,16px)] tracking-[0.2px] text-white mb-0">
              Todos los derechos reservados. CLARO PAY – 2026
            </p>
          </div>
        </section>

        {/* ================= LEGAL FOOTER ================= */}
        <footer className="w-full overflow-hidden bg-[#3c3c3b] px-5 pb-[clamp(24px,3vw,46px)] pt-[clamp(28px,4vw,72px)] text-white">
          <div className="w-full flex flex-col items-center justify-center sm:mx-auto sm:w-full">
            <div className="max-sm:max-w-[250px] sm:max-w-[950px] mx-auto grid gap-8 sm:grid-cols-2 sm:gap-[clamp(80px,18vw,180px)]">
              <div className="flex min-w-0 flex-col gap-[clamp(6px,0.8vw,12px)]">
                <a
                  href="https://claropay.com.ar/p/claropay/faqs.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-full min-w-0 whitespace-normal break-all font-amx-medium text-[clamp(12px,1.1vw,14px)] uppercase leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  FAQS
                </a>
                <a
                  href="mailto:atencion@claropay.com.ar"
                  className="block w-full max-w-full min-w-0 whitespace-normal break-all font-amx-medium text-[clamp(12px,1.1vw,14px)] leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  Ayuda atencion@claropay.com.ar
                </a>
                <a
                  href="https://autogestion.produccion.gob.ar/consumidores"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-full min-w-0 whitespace-normal break-all font-amx-medium text-[clamp(12px,1.1vw,14px)] leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  Reclamos en Defensa del Consumidor
                </a>
              </div>

              <div className="flex min-w-0 flex-col gap-[clamp(6px,0.8vw,12px)]">
                <a
                  href="https://claropay.com.ar/p/claropay/legals.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-full min-w-0 whitespace-normal font-amx-medium text-[clamp(12px,1.1vw,14px)] uppercase leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  Contratos de adhesión - ley n° 24.240 de defensa del
                  consumidor
                </a>
                <a
                  href="https://functions.botmaker.com/rest/public_code_actions/claroarmasivo/form_claropay_bajaweb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-full min-w-0 whitespace-normal font-amx-medium text-[clamp(12px,1.1vw,14px)] uppercase leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  Botón de baja - Botón de arrepentimiento
                </a>
                <a
                  href="https://claropay.com.ar/p/claropay/financial-user-information.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-full min-w-0 whitespace-normal break-all font-amx-medium text-[clamp(12px,1.1vw,14px)] leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  Información al usuario financiero
                </a>
                <a
                  href="https://claropay.com.ar/p/claropay/consejos-de-seguridad.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-full min-w-0 whitespace-normal break-all font-amx-medium text-[clamp(12px,1.1vw,14px)] leading-[1.15] tracking-[0.08em] text-white/80 transition-colors duration-[160ms] ease-out [overflow-wrap:anywhere] hover:text-white sm:break-words sm:tracking-[0.13em]"
                >
                  Consejos de seguridad
                </a>
              </div>
            </div>

            <div className="max-w-[1100px] mt-[clamp(22px,3vw,44px)] w-full min-w-0 space-y-3 font-myriad text-[clamp(5px,1.5vw,12px)] leading-[1.45] tracking-[0.03em] text-white/70 sm:tracking-[0.05em]">
              <p className="w-full max-w-full m-0">
                OPM ARGENTINA S.A CUIT 30-68074306-8 (“CLARO PAY”) se limita a
                ofrecer servicios de pago y no se encuentra autorizado a operar
                como entidad financiera por el BCRA. Los fondos depositados en
                cuentas de pago no constituyen depósitos en una entidad
                financiera, ni cuentan con ninguna de las garantías que tales
                depósitos puedan gozar de acuerdo con la legislación y
                reglamentación aplicables en materia de depósitos en entidades
                financieras.
              </p>
            </div>

            <div className="footer-bar">
              <div className="footer-left">
                <a
                  href="https://www.claro.com.ar"
                  title="Ir a Claro"
                  className="footer-logo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/assets/claropay/claro-logo.svg" alt="Claro" />
                </a>
                <div className="divider" />
                <a
                  href="https://www.americamovil.com/"
                  title="Ir a America Movil"
                  className="footer-logo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/assets/claropay/logo-amx-bco.svg"
                    alt="América Móvil"
                  />
                </a>
              </div>

              <div className="footer-right">
                <a
                  href="http://qr.afip.gob.ar/?qr=_8ICdZZYz2e_8_NV7Vqljg,,"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-card-link"
                >
                  <img src="/assets/claropay/logoarca.jpg" alt="Data Fiscal QR" />
                  <span>
                    Ingresá
                    <br />
                    acá
                  </span>
                </a>

                <a
                  href="https://denuncias.americamovil.com/"
                  className="footer-card-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/assets/claropay/boton_portal_denuncias.webp"
                    title="Botón Portal Denuncias"
                    alt="Botón Portal Denuncias"
                  />
                  <span>Ingresá acá</span>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
