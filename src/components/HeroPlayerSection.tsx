import React from 'react';
import { useRadio } from '../context/RadioContext';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';
import { Play, Pause, Volume2, VolumeX, Smartphone, QrCode, Loader2, Radio } from 'lucide-react';

interface HeroPlayerSectionProps {
  onOpenInstallModal?: () => void;
  onOpenQRModal?: () => void;
  onSwitchToMobile?: () => void;
}

export const HeroPlayerSection: React.FC<HeroPlayerSectionProps> = ({
  onOpenInstallModal,
  onOpenQRModal,
  onSwitchToMobile,
}) => {
  const {
    isPlaying,
    isLoading,
    playbackState,
    togglePlay,
    play,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    currentSongTitle,
  } = useRadio();

  const whatsappUrl = `https://wa.me/${RADIO_CONFIG.whatsappNumber}?text=¡Hola%20FM88%20Somos%2088.3%20FM!%20Quiero%20pedir%20un%20tema:`;

  const getPrimaryStatusLabel = () => {
    if (isPlaying) return 'Al Aire • 88.3 FM';
    return 'Señal en Vivo • 88.3 FM';
  };

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titular principal geométrico en Poppins ExtraBold */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.04] text-white font-heading"
            style={{ textWrap: 'balance' }}
          >
            SOMOS 88.3 FM
          </h1>

          <p className="text-white/95 text-sm sm:text-base font-semibold tracking-wide max-w-2xl mx-auto">
            <span className="text-[#FACC15] font-extrabold">¡LA PRIMERA... SIEMPRE!</span>{' '}
            <span aria-hidden="true">•</span> Música Tropical y Cachaca
          </p>
        </div>

        {/* Contenedor central estilizado sobre cristal oscuro */}
        <div className="max-w-4xl mx-auto fm-glass-card rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Columna izquierda: Logotipo FM88 integrado con luz cálida sutil */}
            <div className="md:col-span-5 flex flex-col items-center text-center space-y-3">
              <div className="relative flex items-center justify-center p-2">
                <img
                  src={FM88_ASSETS.logo}
                  alt="FM88 La Primera Siempre - Logo oficial"
                  referrerPolicy="no-referrer"
                  className="w-48 h-40 sm:w-56 sm:h-48 object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FACC15]">
                La Pionera desde 1993
              </p>
              <p className="text-xs text-white/75">
                {RADIO_CONFIG.city}, {RADIO_CONFIG.country}
              </p>
            </div>

            {/* Columna derecha: Reproductor elegante */}
            <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              {/* Kicker SINTONIZA + Estado limpio */}
              <div className="space-y-1.5 w-full">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FACC15] flex items-center justify-center md:justify-start gap-2">
                  <Radio className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>SINTONIZA</span>
                </p>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-heading">
                  {getPrimaryStatusLabel()}
                </h2>

                <p className="text-sm text-white/80 truncate max-w-md mx-auto md:mx-0">
                  {isPlaying ? currentSongTitle : 'Música Tropical las 24 horas en vivo'}
                </p>

                {playbackState === 'error' && (
                  <button
                    onClick={play}
                    className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#FACC15] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    CONECTAR AQUI
                  </button>
                )}
              </div>

              {/* Botón Play/Pause circular dorado + Botón secundario contorno fino WhatsApp */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 w-full">
                <div className="relative flex items-center justify-center">
                  {isPlaying && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border-2 border-[#FACC15] animate-ring-pulse pointer-events-none"
                    />
                  )}
                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pausar transmisión' : 'Reproducir transmisión'}
                    className="relative z-10 w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#111111] flex items-center justify-center shadow-lg transition-transform cursor-pointer"
                  >
                    {isLoading ? (
                      <Loader2 className="w-7 h-7 animate-spin text-[#111111]" />
                    ) : isPlaying ? (
                      <Pause className="w-7 h-7 fill-current text-[#111111]" />
                    ) : (
                      <Play className="w-7 h-7 fill-current text-[#111111] ml-0.5" />
                    )}
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ border: '1px solid #FACC15' }}
                  className="px-5 py-3 rounded-full text-xs sm:text-sm font-bold text-[#FACC15] hover:bg-[#FACC15] hover:text-[#111111] transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
                  <span>Pedir Tema por WhatsApp</span>
                </a>
              </div>

              {/* Control de volumen + Ecualizador minimalista */}
              <div className="w-full pt-2 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 w-full sm:max-w-[220px]">
                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                    className="text-white/80 hover:text-[#FACC15] transition-colors cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-[#FB923C]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#FACC15]" />
                    )}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    aria-label="Control de volumen"
                    className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-[#FACC15]"
                  />
                  <span className="text-[11px] font-mono tabular-nums text-white/75 w-8 text-right">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-white/80">
                  {onSwitchToMobile && (
                    <button
                      onClick={onSwitchToMobile}
                      className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Vista Móvil</span>
                    </button>
                  )}
                  {onOpenQRModal && (
                    <button
                      onClick={onOpenQRModal}
                      className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>QR</span>
                    </button>
                  )}
                  {onOpenInstallModal && (
                    <button
                      onClick={onOpenInstallModal}
                      className="hover:text-[#FACC15] transition-colors cursor-pointer"
                    >
                      Instalar App
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
