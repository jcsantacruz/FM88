import React from 'react';
import { useRadio } from '../context/RadioContext';
import { Clock, Mic, Radio } from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const { programs, currentShow } = useRadio();

  return (
    <section id="programacion" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FACC15]">
          Programación Principal
        </p>
        <h2
          className="text-3xl sm:text-4xl font-black text-[#FAF8F5] tracking-tight font-heading"
          style={{ textWrap: 'balance' }}
        >
          Nuestros Programas en Vivo
        </h2>
        <p className="text-[#FAF8F5]/80 text-sm sm:text-base">
          Las voces que acompañan tus mañanas con la mejor música tropical y cachaca.
        </p>
      </div>

      {/* Solo los 2 programas principales con imagen grande de los conductores y texto encajado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 max-w-6xl mx-auto pt-6">
        {programs.map((prog) => {
          const isCurrent = currentShow?.id === prog.id;

          return (
            <div
              key={prog.id}
              id={prog.id}
              className={`relative fm-glass-card rounded-3xl overflow-visible sm:min-h-[295px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                isCurrent ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              {/* Columna de texto encajada a la izquierda sin superposición con los conductores */}
              <div className="relative z-10 p-6 sm:p-7 sm:pr-[240px] xl:pr-[260px] flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5 text-[#FACC15] tabular-nums">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{prog.timeSlot}</span>
                    </span>
                    {isCurrent && (
                      <span className="text-[#FAF8F5] font-extrabold flex items-center gap-1.5">
                        <Radio className="w-4 h-4 text-[#FACC15]" />
                        <span>Al aire</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-[1.7rem] font-black text-[#FAF8F5] tracking-tight font-heading leading-tight">
                    {prog.title}
                  </h3>

                  <p className="text-sm font-bold text-[#FACC15] flex items-start gap-2 leading-snug">
                    <Mic className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Con {prog.host}</span>
                  </p>

                  <p className="text-[13px] sm:text-sm text-[#FAF8F5]/85 leading-relaxed pt-0.5">
                    {prog.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#FAF8F5]/75">
                  <span>{prog.statusCategory}</span>
                  <span className="text-[#FACC15]">{prog.tags.join(' · ')}</span>
                </div>
              </div>

              {/* Imagen móvil (<640px) grande y encajada abajo sin tapar descripción */}
              <div className="sm:hidden flex justify-center px-4 pt-2 pointer-events-none select-none overflow-hidden rounded-b-3xl">
                <img
                  src={prog.image}
                  alt={`Conductores de ${prog.title}: ${prog.host}`}
                  referrerPolicy="no-referrer"
                  className="h-72 w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(20,2,6,0.45)]"
                />
              </div>

              {/* Imagen escritorio/tablet (>=640px): altura completa que sobresale levemente arriba como el demo */}
              <div className="hidden sm:flex absolute right-0 bottom-0 h-[calc(100%+4.25rem)] w-auto items-end justify-end pointer-events-none select-none z-20">
                <img
                  src={prog.image}
                  alt={`Conductores de ${prog.title}: ${prog.host}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-none object-contain object-bottom rounded-br-3xl drop-shadow-[0_14px_24px_rgba(20,2,6,0.5)]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
