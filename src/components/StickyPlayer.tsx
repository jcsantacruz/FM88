import React from 'react';
import { useRadio } from '../context/RadioContext';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';
import { Play, Pause, Loader2 } from 'lucide-react';

export const StickyPlayer: React.FC = () => {
  const { isPlaying, isLoading, togglePlay, currentSongTitle, currentShow } = useRadio();

  const isWeekend = (() => {
    const day = new Date().getDay();
    return day === 0 || day === 6;
  })();

  const programLabel = currentShow
    ? `${currentShow.title} · ${currentShow.host}`
    : isWeekend
      ? 'FIN DE SEMANA · LA PRIMERA SIEMPRE'
      : 'FM 88 · LA PRIMERA SIEMPRE';

  return (
    <div className="fixed bottom-0 left-0 w-full z-40 fm-sticky-glass px-4 py-2.5 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-5">
        {/* Miniatura Logo FM 88 intacto */}
        <div className="flex items-center gap-3 shrink-0">
          <img
            src={FM88_ASSETS.logoCentralWhite}
            alt="FM 88 Radio Ñemby"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain shrink-0"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-xs font-extrabold text-[#FAF8F5] tracking-wide font-heading">
              FM 88 · 88.3
            </span>
            <span className="text-[10px] text-[#FAF8F5]/75 font-medium">
              En Vivo
            </span>
          </div>
        </div>

        {/* Play/Pause rápido + Programa actual + Ecualizador minimalista */}
        <div className="flex-1 max-w-2xl flex items-center gap-3 min-w-0">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar señal' : 'Reproducir señal'}
            className="w-10 h-10 rounded-full bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#111111] flex items-center justify-center shadow-md cursor-pointer shrink-0 transition-transform"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#FACC15] truncate">
              {programLabel}
            </p>
            <p className="text-xs font-semibold text-[#FAF8F5]/90 truncate">
              {isPlaying ? currentSongTitle : 'Señal en Vivo • ÑEMBY FM'}
            </p>
          </div>

          {/* Ecualizador minimalista de barras */}
          <div className="hidden sm:flex items-end gap-1 h-5 shrink-0 px-2" aria-hidden="true">
            <span className={`w-1 h-4 bg-[#FAF8F5]/65 rounded-full ${isPlaying ? 'animate-wave-1' : 'scale-y-35 opacity-60'}`} />
            <span className={`w-1 h-5 bg-[#FACC15] rounded-full ${isPlaying ? 'animate-wave-2' : 'scale-y-50 opacity-60'}`} />
            <span className={`w-1 h-5 bg-[#FAF8F5] rounded-full ${isPlaying ? 'animate-wave-3' : 'scale-y-70 opacity-60'}`} />
            <span className={`w-1 h-4 bg-[#FACC15] rounded-full ${isPlaying ? 'animate-wave-4' : 'scale-y-40 opacity-60'}`} />
          </div>
        </div>

        {/* Botón directo de WhatsApp */}
        <div className="shrink-0 flex items-center">
          <a
            href={`https://wa.me/${RADIO_CONFIG.whatsappNumber}?text=¡Hola%20FM88%20Somos%2088.3%20FM!%20Quiero%20pedir%20un%20tema:`}
            target="_blank"
            rel="noreferrer"
            aria-label="Pedidos al WhatsApp"
            className="bg-[#4A0415]/80 border border-[#FACC15] text-[#FAF8F5] hover:bg-[#FACC15] hover:text-[#111111] px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap group"
          >
            <i className="fa-brands fa-whatsapp text-sm text-[#FACC15] group-hover:text-[#111111] transition-colors" aria-hidden="true" />
            <span className="hidden md:inline font-bold tracking-wide">PEDIDOS AL WHATSAPP</span>
          </a>
        </div>
      </div>
    </div>
  );
};
