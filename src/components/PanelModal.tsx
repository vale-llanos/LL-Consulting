import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { PanelKey } from './Navbar';
import { SEND_ERROR, sendContact } from '../lib/sendContact';

interface PanelModalProps {
  activePanel: PanelKey;
  onChangePanel: (panel: PanelKey) => void;
}

export function PanelModal({ activePanel, onChangePanel }: PanelModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    goal: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onChangePanel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onChangePanel]);

  useEffect(() => {
    if (activePanel === 'contacto') {
      setSubmitted(false);
      setFormError('');
    }
  }, [activePanel]);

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
    <AnimatePresence>
      {activePanel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => onChangePanel(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="panel-heading"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-neutral-950 border border-gray-700 rounded-2xl p-6 sm:p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs text-[#64CEFB] tracking-tight mb-1">
                  VL Consulting
                </p>
                <h2
                  id="panel-heading"
                  className="text-2xl font-medium tracking-tight text-white"
                >
                  {activePanel === 'como-trabajamos' &&
                    'Primero medimos, después construimos'}
                  {activePanel === 'contacto' && 'Agenda una conversación'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onChangePanel(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 text-white/80 hover:text-white hover:border-gray-500 transition-colors cursor-pointer shrink-0"
                aria-label="Cerrar ventana"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {activePanel === 'como-trabajamos' && (
              <div className="space-y-4 text-sm text-white/80 leading-relaxed">
                <div className="border-t border-gray-800 pt-3.5">
                  <h3 className="text-white font-medium mb-1">
                    1. Diagnóstico
                  </h3>
                  <p>
                    Entendemos tu negocio, medimos tiempos, pérdidas y horas
                    manuales.
                  </p>
                </div>
                <div className="border-t border-gray-800 pt-3.5">
                  <h3 className="text-white font-medium mb-1">2. Diseño</h3>
                  <p>
                    Definimos el flujo, los datos y cuándo interviene una
                    persona.
                  </p>
                </div>
                <div className="border-t border-gray-800 pt-3.5">
                  <h3 className="text-white font-medium mb-1">
                    3. Implementación
                  </h3>
                  <p>
                    Construimos sobre tus herramientas y probamos con casos
                    reales.
                  </p>
                </div>
                <div className="border-t border-gray-800 pt-3.5">
                  <h3 className="text-white font-medium mb-1">
                    4. Acompañamiento
                  </h3>
                  <p>
                    Capacitamos al equipo y revisamos resultados a los 30 días.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onChangePanel('contacto')}
                    className="group inline-flex items-center gap-2 bg-black hover:bg-gray-900 text-white rounded-full px-6 py-3 text-sm font-medium border border-gray-700 transition-colors cursor-pointer"
                  >
                    <span>Agenda una conversación</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            )}

            {activePanel === 'contacto' && (
              <div>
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
                        onChangePanel(null);
                      }}
                      className="inline-flex items-center justify-center bg-black hover:bg-gray-900 text-white rounded-full px-6 py-3 text-sm font-medium border border-gray-700 transition-colors cursor-pointer"
                    >
                      Volver al inicio
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <p className="text-sm text-white/80">
                      Cuéntanos brevemente qué proceso quieres agilizar en tu
                      empresa y coordinamos una sesión inicial de 30 minutos.
                    </p>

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
                          htmlFor="contact-name"
                          className="block text-xs text-white/80 mb-1.5"
                        >
                          Nombre completo
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          placeholder="Camila Restrepo"
                          className="w-full rounded-lg bg-black border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs text-white/80 mb-1.5"
                        >
                          Empresa
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              company: e.target.value,
                            }))
                          }
                          placeholder="Tu pyme"
                          className="w-full rounded-lg bg-black border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs text-white/80 mb-1.5"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="camila@tuempresa.co"
                        className="w-full rounded-lg bg-black border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-goal"
                        className="block text-xs text-white/80 mb-1.5"
                      >
                        ¿Qué problema quieres resolver primero?
                      </label>
                      <textarea
                        id="contact-goal"
                        rows={3}
                        value={formData.goal}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            goal: e.target.value,
                          }))
                        }
                        placeholder="Ej. Automatizar seguimiento de cotizaciones y respuestas en WhatsApp."
                        className="w-full rounded-lg bg-black border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-1 flex justify-end">
                      <button
                        type="submit"
                        disabled={sending}
                        className="group inline-flex items-center gap-2 bg-black hover:bg-gray-900 text-white rounded-full px-6 py-3 text-sm font-medium border border-gray-700 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                      >
                        <span>{sending ? 'Enviando…' : 'Enviar solicitud'}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
