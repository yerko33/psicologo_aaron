import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BrainCircuit, CheckCircle2, Trophy } from 'lucide-react';
import { useState } from 'react';
import { ServiceId } from '../data/practiceData';

interface SpotlightTabsSectionProps {
  activeTab: 'deportiva' | 'wisc-v';
  onChangeTab: (tab: 'deportiva' | 'wisc-v') => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function SpotlightTabsSection({
  activeTab,
  onChangeTab,
  onSelectService,
}: SpotlightTabsSectionProps) {
  const [sportsImgError, setSportsImgError] = useState(false);
  const [wiscImgError, setWiscImgError] = useState(false);

  return (
    <section
      id="servicios-destacados"
      className="border-b border-[#d1d1d1] bg-[#f5f5ea] py-20 lg:py-24"
    >
      <span
        id="deportiva"
        className="relative -top-20 block h-0 w-0 overflow-hidden"
        aria-hidden="true"
      />
      <span
        id="wisc-v"
        className="relative -top-20 block h-0 w-0 overflow-hidden"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#5f6442]">
              Áreas Especializadas de Mayor Demanda
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-display text-[clamp(1.85rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-[#3a3a3a]"
            >
              Psicología Deportiva y Evaluación Cognitiva WISC-V
            </h2>
          </div>

          {/* Segmented Tab Controls in Melaty Palette */}
          <div
            role="tablist"
            aria-label="Servicios especializados"
            className="inline-flex rounded-full border border-[#d1d1d1] bg-[#fffff3] p-1.5 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'deportiva'}
              onClick={() => onChangeTab('deportiva')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442] ${
                activeTab === 'deportiva'
                  ? 'bg-[#5f6442] text-white'
                  : 'text-[#3a3a3a] hover:bg-[#f5f5ea]'
              }`}
            >
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>Psicología Deportiva</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'wisc-v'}
              onClick={() => onChangeTab('wisc-v')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5f6442] ${
                activeTab === 'wisc-v'
                  ? 'bg-[#5f6442] text-white'
                  : 'text-[#3a3a3a] hover:bg-[#f5f5ea]'
              }`}
            >
              <BrainCircuit className="h-4 w-4" aria-hidden="true" />
              <span>Evaluación Cognitiva WISC-V</span>
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden border border-[#d1d1d1] bg-[#fffff3]">
          <AnimatePresence mode="wait">
            {activeTab === 'deportiva' ? (
              <motion.div
                key="tab-deportiva"
                role="tabpanel"
                aria-label="Psicología Deportiva"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-stretch lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5a5a52]">
                      <span className="font-semibold text-[#314524]">
                        Club Deportivo Español de Osorno
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Docencia ULagos</span>
                      <span aria-hidden="true">·</span>
                      <span>Online para todo Chile</span>
                    </div>

                    <h3 className="mt-3 font-marcellus text-2xl leading-snug text-[#3a3a3a] sm:text-3xl">
                      Entrenamiento mental para competir con temple y concentración
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#4a4a45] sm:text-base">
                      Desde mi trabajo directo con el{' '}
                      <strong className="font-semibold text-[#3a3a3a]">
                        primer equipo de básquetbol del Club Deportivo Español de Osorno
                      </strong>{' '}
                      y la docencia universitaria en{' '}
                      <strong className="font-semibold text-[#3a3a3a]">
                        Universidad de Los Lagos (ULagos)
                      </strong>
                      , acompaño a deportistas competitivos, juveniles, entrenadores y clubes de todo Chile para transformar la presión en rendimiento sostenido.
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="border border-[#d1d1d1] bg-[#f5f5ea]/60 p-4">
                        <p className="font-display text-sm font-semibold text-[#314524]">
                          Manejo de presión y error
                        </p>
                        <p className="mt-1 text-sm text-[#4a4a45]">
                          Estrategias breves para soltar fallos en competencia y volver al plan de juego.
                        </p>
                      </div>
                      <div className="border border-[#d1d1d1] bg-[#f5f5ea]/60 p-4">
                        <p className="font-display text-sm font-semibold text-[#314524]">
                          Foco y rutinas precompetitivas
                        </p>
                        <p className="mt-1 text-sm text-[#4a4a45]">
                          Protocolos mentales previos a partidos decisivos, finales o clasificatorios.
                        </p>
                      </div>
                      <div className="border border-[#d1d1d1] bg-[#f5f5ea]/60 p-4">
                        <p className="font-display text-sm font-semibold text-[#314524]">
                          Trabajo con entrenadores
                        </p>
                        <p className="mt-1 text-sm text-[#4a4a45]">
                          Comunicación en camarín, liderazgo formativo y cohesión de plantel.
                        </p>
                      </div>
                      <div className="border border-[#d1d1d1] bg-[#f5f5ea]/60 p-4">
                        <p className="font-display text-sm font-semibold text-[#314524]">
                          Retorno tras lesiones
                        </p>
                        <p className="mt-1 text-sm text-[#4a4a45]">
                          Recuperación de confianza física y adherencia a la rehabilitación.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d1d1d1] pt-6">
                    <div>
                      <p className="text-xs font-medium text-[#5a5a52]">
                        Sesión individual ($28.000 CLP) · Planes para clubes
                      </p>
                      <p className="text-sm font-semibold text-[#3a3a3a]">
                        100% Online para deportistas y cuerpos técnicos de todo Chile
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService('deportiva')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#5f6442] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Agendar evaluación deportiva</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="relative min-h-[300px] border-t border-[#d1d1d1] bg-[#314524] lg:col-span-5 lg:border-t-0 lg:border-l">
                  {!sportsImgError ? (
                    <img
                      src="/src/assets/images/sports_psychology_court_1795921206214.jpg"
                      alt="Psicología deportiva en cancha de básquetbol"
                      referrerPolicy="no-referrer"
                      onError={() => setSportsImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center text-white">
                      <Trophy className="mb-3 h-10 w-10 text-[#afb397]" aria-hidden="true" />
                      <p className="font-display text-lg font-medium">
                        Psicología Deportiva
                      </p>
                      <p className="mt-1 text-sm text-[#f5f5ea]/80">
                        Club Español de Osorno · ULagos
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="tab-wisc"
                role="tabpanel"
                aria-label="Evaluación Cognitiva WISC-V"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-stretch lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5a5a52]">
                      <span className="font-semibold text-[#314524]">
                        Certificación oficial CEDETI UC
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>6 a 16 años</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">$90.000 CLP</span>
                    </div>

                    <h3 className="mt-3 font-marcellus text-2xl leading-snug text-[#3a3a3a] sm:text-3xl">
                      Evaluación Cognitiva WISC-V: claridad para padres y colegios
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#4a4a45] sm:text-base">
                      Cuando el colegio sugiere una evaluación o deseas entender cómo aprende mejor tu hijo o hija, el proceso debe ser amable, sin presiones y explicado en palabras simples.
                    </p>

                    <div className="mt-6 space-y-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#5f6442]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-sm font-semibold text-[#3a3a3a]">
                            1. ¿Qué evalúa?
                          </p>
                          <p className="mt-0.5 text-sm text-[#4a4a45]">
                            Cinco áreas cognitivas clave: comprensión verbal, habilidades visoespaciales, razonamiento fluido, memoria de trabajo y velocidad de procesamiento, revelando fortalezas y necesidades de apoyo.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#5f6442]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-sm font-semibold text-[#3a3a3a]">
                            2. ¿Cuántas sesiones contempla el proceso?
                          </p>
                          <p className="mt-0.5 text-sm text-[#4a4a45]">
                            Contempla 3 instancias: entrevista inicial con madres, padres o cuidadores; 1 a 2 sesiones presenciales de aplicación respetando el ritmo y pausas del niño; y sesión de devolución final.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#5f6442]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display text-sm font-semibold text-[#3a3a3a]">
                            3. ¿Qué informe se entrega y cómo agendar?
                          </p>
                          <p className="mt-0.5 text-sm text-[#4a4a45]">
                            Entrego un informe formal válido para colegios, programas PIE o especialistas, con sugerencias concretas para casa y aula. Valor cerrado de $90.000 CLP.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d1d1d1] pt-6">
                    <div>
                      <p className="font-display text-lg font-semibold text-[#314524] tabular-nums">
                        $90.000 CLP · Proceso completo
                      </p>
                      <p className="text-xs text-[#5a5a52]">
                        Aplicación presencial en Centro Médico Vertiente, Osorno + informe y devolución
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService('wisc-v')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#5f6442] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#314524] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Reservar Evaluación WISC-V</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="relative min-h-[300px] border-t border-[#d1d1d1] bg-[#f5f5ea] lg:col-span-5 lg:border-t-0 lg:border-l">
                  {!wiscImgError ? (
                    <img
                      src="/src/assets/images/wisc_cognitive_assessment_1795921207734.jpg"
                      alt="Evaluación cognitiva WISC-V con cubos y protocolo clínico"
                      referrerPolicy="no-referrer"
                      onError={() => setWiscImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center">
                      <BrainCircuit className="mb-3 h-10 w-10 text-[#5f6442]" aria-hidden="true" />
                      <p className="font-display text-lg font-medium text-[#3a3a3a]">
                        Evaluación Cognitiva WISC-V
                      </p>
                      <p className="mt-1 text-sm text-[#5a5a52]">
                        Certificación CEDETI UC · Osorno
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
