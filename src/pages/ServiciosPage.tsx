import { ArrowRight, Bot, GraduationCap, Zap } from 'lucide-react';
import { HERO_VIDEO_URL } from '../components/HeroSection';
import { Navbar, type PanelKey } from '../components/Navbar';
import { ShinyText } from '../components/ShinyText';

interface ServiciosPageProps {
  activePanel: PanelKey;
  onOpenPanel: (panel: PanelKey) => void;
}

const SERVICES = [
  {
    id: 'automatizacion',
    icon: Zap,
    title: 'Automatización',
    description:
      'Conectamos WhatsApp, correo, hojas de cálculo y CRM para eliminar tareas repetitivas.',
  },
  {
    id: 'asistentes-ia',
    icon: Bot,
    title: 'Asistentes con IA',
    description:
      'Responden con la información de tu negocio y pasan a una persona cuando hace falta.',
  },
  {
    id: 'capacitacion',
    icon: GraduationCap,
    title: 'Capacitación',
    description: 'Tu equipo aprende a usar IA en sus tareas reales.',
  },
] as const;

export function ServiciosPage({ activePanel, onOpenPanel }: ServiciosPageProps) {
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
            Servicios
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl leading-tight tracking-tighter font-medium text-white mb-6">
            <span className="block text-white font-medium">Qué podemos</span>
            <ShinyText
              text="hacer por ti."
              className="block font-medium pb-[0.06em]"
              baseColor="#64CEFB"
              shineColor="#ffffff"
              speed={3}
              spreadDeg={100}
            />
          </h1>

          <p className="text-white/80 text-sm lg:text-base leading-relaxed max-w-xl mb-12 md:mb-14">
            Empezamos por el problema que más tiempo o dinero te cuesta.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 md:mb-14">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 flex flex-col items-start transition-colors duration-200 hover:border-[#64CEFB]"
                >
                  <Icon
                    className="w-8 h-8 text-[#64CEFB] mb-6"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl lg:text-2xl font-medium tracking-tight text-white mb-3">
                    {service.title}
                  </h2>
                  <p className="text-white/80 text-sm lg:text-base leading-relaxed">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div>
            <button
              type="button"
              onClick={() => onOpenPanel('contacto')}
              className="group inline-flex items-center gap-3 bg-black hover:bg-gray-900 text-white rounded-full px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-medium border border-gray-700/80 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Agenda una conversación</span>
              <ArrowRight
                className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
