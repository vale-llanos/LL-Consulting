import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HERO_VIDEO_URL } from '../components/HeroSection';
import { Navbar, type PanelKey } from '../components/Navbar';
import { ShinyText } from '../components/ShinyText';
import { SEND_ERROR, sendContact } from '../lib/sendContact';

interface ContactoPageProps {
  activePanel: PanelKey;
  onOpenPanel: (panel: PanelKey) => void;
}

export function ContactoPage({ activePanel, onOpenPanel }: ContactoPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    goal: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setFormError('Por favor ingresa tu nombre.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setFormError('');
    setSending(true);
    try {
      await sendContact(formData);
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      setFormError(SEND_ERROR);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-[#000000] text-white font-sans">
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="fixed inset-0 bg-black/60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto min-h-screen px-6 sm:px-8 lg:px-12 py-6 lg:py-8 flex flex-col">
        <Navbar activePanel={activePanel} onOpenPanel={onOpenPanel} />

        <div className="flex-1 flex flex-col justify-center py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="uppercase text-white/80 text-xs lg:text-sm tracking-tight mb-4 md:mb-6">
                Contacto
              </p>

              <h1 className="text-5xl sm:text-6xl md:text-7xl leading-tight tracking-tighter font-medium text-white mb-6">
                <span className="block text-white font-medium">
                  Agenda una
                </span>
                <ShinyText
                  text="conversación."
                  className="block font-medium pb-[0.06em]"
                  baseColor="#64CEFB"
                  shineColor="#ffffff"
                  speed={3}
                  spreadDeg={100}
                />
              </h1>

              <p className="text-white/80 text-sm lg:text-base leading-relaxed max-w-md">
                Cuéntanos brevemente qué proceso quieres agilizar en tu empresa
                y coordinamos una sesión inicial de 30 minutos.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-4 text-sm text-white/80">
                  <div className="inline-flex items-center gap-2 text-[#64CEFB] font-medium">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Solicitud recibida</span>
                  </div>
                  <p>
                    Gracias, {formData.name}. Revisaremos tu mensaje y te
                    escribiremos a{' '}
                    <span className="text-white">{formData.email}</span> para
                    coordinar la conversación.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        company: '',
                        email: '',
                        goal: '',
                      });
                    }}
                    className="inline-flex items-center justify-center bg-black hover:bg-gray-900 text-white rounded-full px-6 py-3 text-sm font-medium border border-gray-700 transition-colors cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {formError && (
                    <p
                      role="alert"
                      className="text-xs text-red-400 bg-red-950/40 border border-red-900/60 rounded-lg px-3 py-2"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="page-contact-name"
                        className="block text-xs text-white/80 mb-1.5"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="page-contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Camila Restrepo"
                        className="w-full rounded-lg bg-black/70 border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="page-contact-company"
                        className="block text-xs text-white/80 mb-1.5"
                      >
                        Empresa
                      </label>
                      <input
                        id="page-contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            company: e.target.value,
                          }))
                        }
                        placeholder="Tu pyme"
                        className="w-full rounded-lg bg-black/70 border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="page-contact-email"
                      className="block text-xs text-white/80 mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="page-contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="camila@tuempresa.co"
                      className="w-full rounded-lg bg-black/70 border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="page-contact-goal"
                      className="block text-xs text-white/80 mb-1.5"
                    >
                      ¿Qué problema quieres resolver primero?
                    </label>
                    <textarea
                      id="page-contact-goal"
                      rows={4}
                      value={formData.goal}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          goal: e.target.value,
                        }))
                      }
                      placeholder="Ej. Automatizar seguimiento de cotizaciones y respuestas en WhatsApp."
                      className="w-full rounded-lg bg-black/70 border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex items-center gap-3 bg-black hover:bg-gray-900 text-white rounded-full px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-medium border border-gray-700/80 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                    >
                      <span>{sending ? 'Enviando…' : 'Agenda una conversación'}</span>
                      <ArrowRight
                        className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
