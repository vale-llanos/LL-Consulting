import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';

export type PanelKey = 'como-trabajamos' | 'contacto' | null;

interface NavbarProps {
  activePanel: PanelKey;
  onOpenPanel: (panel: PanelKey) => void;
}

export function Navbar({ activePanel, onOpenPanel }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const handleRouteClick = () => {
    setMobileMenuOpen(false);
    onOpenPanel(null);
  };

  const handlePanelClick = (panel: Exclude<PanelKey, null>) => {
    setMobileMenuOpen(false);
    onOpenPanel(panel);
  };

  return (
    <>
      <header className="flex items-center justify-between gap-8 shrink-0">
        {/* Logo: Circular 2px white border with filled white LL + Consulting */}
        <Link
          to="/"
          onClick={handleRouteClick}
          className="inline-flex items-center gap-3 text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full pr-2"
          aria-label="VL Consulting - Inicio"
        >
          <span className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center shrink-0">
            <svg
              width="20"
              height="16"
              viewBox="0 0 20 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M0.8 1.5H3.7L5.3 9.8L6.9 1.5H9.8L6.7 14.2H3.9L0.8 1.5ZM11.4 1.5H14.4V11.3H19.2V14.2H11.4V1.5Z"
                fill="#FFFFFF"
              />
            </svg>
          </span>
          <span className="text-base font-medium tracking-tight text-white">
            Consulting
          </span>
        </Link>

        {/* Desktop Navigation Pill Container */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 px-6 py-2.5 rounded-full border border-gray-700 bg-black/40 backdrop-blur-md"
        >
          <NavLink
            to="/"
            end
            onClick={handleRouteClick}
            className={({ isActive }) =>
              `inline-flex items-center gap-1 text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                isActive && activePanel === null
                  ? 'text-white font-medium'
                  : 'text-white/80 hover:text-white'
              }`
            }
          >
            <span>Inicio</span>
          </NavLink>

          <NavLink
            to="/servicios"
            onClick={handleRouteClick}
            className={({ isActive }) =>
              `inline-flex items-center gap-1 text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                isActive && activePanel === null
                  ? 'text-white font-medium'
                  : 'text-white/80 hover:text-white'
              }`
            }
          >
            <span>Servicios</span>
          </NavLink>

          <NavLink
            to="/como-trabajamos"
            onClick={handleRouteClick}
            className={({ isActive }) =>
              `inline-flex items-center gap-1 text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                isActive && activePanel === null
                  ? 'text-white font-medium'
                  : 'text-white/80 hover:text-white'
              }`
            }
          >
            <span>Cómo trabajamos</span>
          </NavLink>

          <button
            type="button"
            onClick={() => handlePanelClick('contacto')}
            className={`inline-flex items-center gap-1 text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
              activePanel === 'contacto' || pathname === '/contacto'
                ? 'text-white font-medium'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <span>Contacto</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>

        {/* Mobile Hamburger Trigger (< lg) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-gray-700 bg-black/50 text-white/80 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 lg:hidden bg-black/95 backdrop-blur-md flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={handleRouteClick}
                className="inline-flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                  <svg
                    width="20"
                    height="16"
                    viewBox="0 0 20 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M0.8 1.5H3.7L5.3 9.8L6.9 1.5H9.8L6.7 14.2H3.9L0.8 1.5ZM11.4 1.5H14.4V11.3H19.2V14.2H11.4V1.5Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </span>
                <span className="text-base font-medium text-white">
                  Consulting
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-gray-700 text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menú móvil" className="flex flex-col gap-5 my-auto">
              <NavLink
                to="/"
                end
                onClick={handleRouteClick}
                className={({ isActive }) =>
                  `inline-flex items-center justify-between py-2 text-2xl font-medium transition-colors text-left border-b border-gray-800 ${
                    isActive && activePanel === null
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                  }`
                }
              >
                <span>Inicio</span>
              </NavLink>

              <NavLink
                to="/servicios"
                onClick={handleRouteClick}
                className={({ isActive }) =>
                  `inline-flex items-center justify-between py-2 text-2xl font-medium transition-colors text-left border-b border-gray-800 ${
                    isActive && activePanel === null
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                  }`
                }
              >
                <span>Servicios</span>
              </NavLink>

              <NavLink
                to="/como-trabajamos"
                onClick={handleRouteClick}
                className={({ isActive }) =>
                  `inline-flex items-center justify-between py-2 text-2xl font-medium transition-colors text-left border-b border-gray-800 ${
                    isActive && activePanel === null
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                  }`
                }
              >
                <span>Cómo trabajamos</span>
              </NavLink>

              <button
                type="button"
                onClick={() => handlePanelClick('contacto')}
                className="inline-flex items-center justify-between py-2 text-2xl font-medium text-white/80 hover:text-white transition-colors text-left border-b border-gray-800 cursor-pointer"
              >
                <span>Contacto</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </nav>

            <button
              type="button"
              onClick={() => handlePanelClick('contacto')}
              className="group w-full inline-flex items-center justify-center gap-3 bg-black hover:bg-gray-900 text-white rounded-full px-6 py-3.5 text-sm font-medium border border-gray-700 transition-colors cursor-pointer"
            >
              <span>Agenda una conversación</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
