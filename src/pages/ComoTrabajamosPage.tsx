import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_VIDEO_URL } from '../components/HeroSection';
import { Navbar, type PanelKey } from '../components/Navbar';
import { ShinyText } from '../components/ShinyText';

interface ComoTrabajamosPageProps {
  activePanel: PanelKey;
  onOpenPanel: (panel: PanelKey) => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Medimos tiempos, pérdidas y horas manuales.',
  },
  {
    number: '02',
    title: 'Diseño',
    description: 'Definimos el flujo, los datos y cuándo interviene una persona.',
  },
  {
    number: '03',
    title: 'Implementación',
    description: 'Construimos sobre tus herramientas y probamos con casos reales.',
  },
  {
    number: '04',
    title: 'Acompañamiento',
    description: 'Capacitamos al equipo y revisamos resultados a los 30 días.',
  },
] as const;

const COMMITMENTS = [
  'Primero los números',
  'Sobre lo que ya usas',
  'Personas al mando',
] as const;

export function ComoTrabajamosPage({
  activePanel,
  onOpenPanel,
}: ComoTrabajamosPageProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full min-h-screen bg-[#000000] text-white font-sans">
      {/* Fixed full-screen looping video background */}
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover pointer-events-none"
        aria-hidden="true"
      />

      {/* Fixed black/60 contrast overlay for readability */}
      <div
        className="fixed inset-0 bg-black/60 pointer-events-none"
        aria-hidden="true"
      />

      {/* Scrollable Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-screen px-6 sm:px-8 lg:px-12 py-6 lg:py-8 flex flex-col">
        <Navbar activePanel={activePanel} onOpenPanel={onOpenPanel} />

        <div className="flex-1 flex flex-col justify-center py-12 md:py-16 lg:py-20">
          <p className="uppercase text-white/80 text-xs lg:text-sm tracking-tight mb-4 md:mb-6">
            Cómo trabajamos
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl leading-tight tracking-tighter font-medium text-white mb-12 md:mb-16">
            <span className="block text-white font-medium">
              Primero medimos,
            </span>
            <ShinyText
              text="después construimos."
              className="block font-medium pb-[0.06em]"
              baseColor="#64CEFB"
              shineColor="#ffffff"
              speed={3}
              spreadDeg={100}
            />
          </h1>

          {/* 4-step timeline: vertical on mobile, 4 columns on lg */}
          <div className="relative mb-12 md:mb-16">
            {/* Desktop horizontal connector line */}
            <div
              className="hidden lg:block absolute top-3.5 left-0 right-0 h-px bg-white/20"
              aria-hidden="true"
            />
            {/* Mobile vertical connector line */}
            <div
              className="lg:hidden absolute top-3.5 bottom-3.5 left-3.5 w-px bg-white/20"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {STEPS.map((step, index) => (
                <motion.li
                  key={step.number}
                  initial={
                    shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          delay: index * 0.14,
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                  className="relative pl-10 lg:pl-0 lg:pt-10"
                >
                  {/* Step marker on connector line */}
                  <span
                    className="absolute left-0 top-0.5 lg:left-0 lg:top-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-black border border-white/20 text-xs font-mono tabular-nums text-[#64CEFB]"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="text-sm font-mono tabular-nums text-[#64CEFB]">
                      {step.number}
                    </span>
                    <h2 className="text-xl lg:text-2xl font-medium tracking-tight text-white">
                      {step.title}
                    </h2>
                  </div>

                  <p className="text-white/80 text-sm lg:text-base leading-relaxed">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* 3 short commitments in a row (stacked on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 border-t border-white/15 pt-8 mb-12 md:mb-14">
            {COMMITMENTS.map((commitment) => (
              <p
                key={commitment}
                className="text-base lg:text-lg font-medium tracking-tight text-white/80"
              >
                {commitment}
              </p>
            ))}
          </div>

          {/* CTA linking to /contacto */}
          <div>
            <Link
              to="/contacto"
              onClick={() => onOpenPanel(null)}
              className="group inline-flex items-center gap-3 bg-black hover:bg-gray-900 text-white rounded-full px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-medium border border-gray-700/80 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Agenda una conversación</span>
              <ArrowRight
                className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
