import { ArrowRight } from 'lucide-react';
import { Navbar, type PanelKey } from './Navbar';
import { ShinyText } from './ShinyText';

export const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4';

interface HeroSectionProps {
  activePanel: PanelKey;
  onOpenPanel: (panel: PanelKey) => void;
}

export function HeroSection({ activePanel, onOpenPanel }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative w-full h-screen overflow-hidden bg-[#000000] text-white font-sans"
    >
      {/* Full-screen looping video background */}
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        aria-hidden="true"
      />

      {/* Contrast scrim for text legibility across video frames */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/75 pointer-events-none"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 sm:px-8 lg:px-12 py-6 lg:py-8 flex flex-col justify-between">
        <Navbar activePanel={activePanel} onOpenPanel={onOpenPanel} />

        {/* Hero Section (center / main anchor) */}
        <div className="my-auto py-4 flex flex-col items-start">
          <p className="uppercase text-white/80 text-xs lg:text-sm tracking-tight mb-4 md:mb-6">
            Para Pymes que quieren crecer sin mas carga manual
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.85] tracking-tighter font-medium text-white mb-8 md:mb-10">
            <span className="block text-white font-medium">
              Transformación digital
            </span>
            <ShinyText
              text="Paso a paso."
              className="block font-medium mt-2 md:mt-3 pb-[0.08em]"
              baseColor="#64CEFB"
              shineColor="#ffffff"
              speed={3}
              spreadDeg={100}
            />
          </h1>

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

        {/* Bottom-right corner paragraph */}
        <div className="w-full flex justify-end shrink-0">
          <p className="text-white/80 text-sm lg:text-base leading-relaxed max-w-md text-right">
            Ayudamos a pymes en Colombia a solucionar problemas, ahorrar tiempo
            y vender mejor con IA y automatización.
          </p>
        </div>
      </div>
    </section>
  );
}
