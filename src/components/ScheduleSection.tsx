import React from 'react';
import { useRadio } from '../context/RadioContext';
import { Clock, Mic, Radio } from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const { programs, currentShow } = useRadio();

  return (
    <section id="programacion" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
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

      {/* Solo los 2 programas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {programs.map((prog) => {
          const isCurrent = currentShow?.id === prog.id;

          return (
            <div
              key={prog.id}
              id={prog.id}
              className={`fm-glass-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                isCurrent ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 text-[#FACC15] tabular-nums">
                    <Clock className="w-4 h-4" />
                    <span>{prog.timeSlot}</span>
                  </span>
                  {isCurrent && (
                    <span className="text-[#FAF8F5] font-extrabold flex items-center gap-1.5">
                      <Radio className="w-4 h-4 text-[#FACC15]" />
                      <span>Al aire</span>
                    </span>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#FAF8F5] tracking-tight font-heading">
                  {prog.title}
                </h3>

                <p className="text-sm font-bold text-[#FACC15] flex items-center gap-2">
                  <Mic className="w-4 h-4 shrink-0" />
                  <span>Con {prog.host}</span>
                </p>

                <p className="text-sm text-[#FAF8F5]/80 leading-relaxed">{prog.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-[#FAF8F5]/70">
                <span>{prog.statusCategory}</span>
                <span className="text-[#FACC15]">{prog.tags.join(' · ')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
