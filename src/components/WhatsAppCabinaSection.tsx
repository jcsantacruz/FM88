import React from 'react';
import { RADIO_CONFIG } from '../config/radioConfig';
import { MessageCircle, Send } from 'lucide-react';

export const WhatsAppCabinaSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${RADIO_CONFIG.whatsappNumber}?text=¡Hola%20FM88%20Somos%2088.3%20FM!%20Quiero%20pedir%20un%20tema%20tropical%20y%20enviar%20un%20saludo:`;

  return (
    <section id="pedidos" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto fm-glass-card rounded-3xl p-8 sm:p-10 shadow-xl border border-[#FACC15]/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2.5 text-center md:text-left">
            <p className="text-xs uppercase tracking-[0.2em] font-extrabold text-[#FACC15]">
              Cabina Directa · {RADIO_CONFIG.city}, {RADIO_CONFIG.country}
            </p>

            <h2
              className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading"
              style={{ textWrap: 'balance' }}
            >
              Pide tu música tropical o cachaca al aire
            </h2>

            <p className="text-white/80 text-sm sm:text-base max-w-xl">
              Envía tu mensaje o nota de voz directo a la cabina de Radio Ñemby 88.3 FM.
            </p>

            <p className="text-base font-extrabold text-[#FACC15] pt-1 flex items-center justify-center md:justify-start gap-2 tabular-nums">
              <MessageCircle className="w-5 h-5" />
              <span>{RADIO_CONFIG.whatsappFormatted}</span>
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#111111] font-extrabold text-sm px-7 py-3.5 rounded-full shadow-lg flex items-center gap-2.5 transition-all whitespace-nowrap"
          >
            <span>Escribir por WhatsApp</span>
            <Send className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
