import React from 'react';
import { useRadio } from '../context/RadioContext';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';
import { Play, Pause, Volume2, VolumeX, Smartphone, QrCode, Loader2, Radio, Download } from 'lucide-react';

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
    return 'Señal en Vivo • ÑEMBY FM';
  };

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titular principal e identificador centrado con eslogan exacto */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2">
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black italic tracking-tight leading-[1.04] text-[#FAF8F5] font-heading"
            style={{ textWrap: 'balance' }}
          >
            SOMOS FM 88
          </h1>

          <p className="text-[#FAF8F5]/95 text-sm sm:text-lg font-bold tracking-[0.14em] uppercase max-w-2xl mx-auto text-center">
            LA PRIMERA SIEMPRE
          </p>

          <div className="flex justify-center pt-0.5" aria-hidden="true">
            <svg viewBox="0 0 240 12" className="w-48 h-2.5">
              <path
                d="M12 10 Q120 2 228 10"
                fill="none"
                stroke="#FACC15"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </svg>
          </div>
        </div>

        {/* Contenedor central sobre cristal rojo oscuro translúcido */}
        <div className="max-w-4xl mx-auto fm-glass-card rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Columna izquierda: Logotipo original intacto sin filtros ni alteraciones */}
            <div className="md:col-span-5 flex flex-col items-center text-center space-y-3 md:border-r md:border-white/15 md:pr-6">
              <div className="relative flex items-center justify-center p-2">
                <img
                  src={FM88_ASSETS.logoCentralWhite}
                  alt="FM88 La Primera Siempre - Logo oficial"
                  referrerPolicy="no-referrer"
                  className="w-48 h-40 sm:w-56 sm:h-48 object-contain"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FAF8F5]/80">
                La Pionera desde 1993
              </p>
            </div>

            {/* Columna derecha: Reproductor claro y equilibrado */}
            <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              {/* Kicker SINTONIZA estilo muestra + Estado limpio */}
              <div className="space-y-2 w-full">
                <div className="flex justify-center md:justify-start">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#FACC15] text-[#111111] text-[11px] font-black uppercase tracking-[0.18em] shadow-sm">
                    <Radio className="w-3 h-3" />
                    <span>SINTONIZA</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FAF8F5] tracking-tight font-heading pt-1">
                  {getPrimaryStatusLabel()}
                </h2>

                <p className="text-sm text-[#FAF8F5]/80 truncate max-w-md mx-auto md:mx-0">
                  {isPlaying ? currentSongTitle : 'Música Tropical las 24 horas.'}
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

              {/* Botón Play/Pause amarillo moderado + Botón PEDIDOS AL WHATSAPP */}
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
                  className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#4A0415]/75 hover:bg-[#FACC15] border border-[#FACC15] text-[#FAF8F5] hover:text-[#111111] transition-colors flex items-center gap-2.5 whitespace-nowrap group"
                >
                  <i
                    className="fa-brands fa-whatsapp text-base text-[#FACC15] group-hover:text-[#111111] transition-colors"
                    aria-hidden="true"
                  />
                  <span className="font-bold tracking-wide">PEDIDOS AL WHATSAPP</span>
                </a>
              </div>

              {/* Control de volumen + accesos secundarios */}
              <div className="w-full pt-3 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 w-full sm:max-w-[220px]">
                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                    className="text-[#FAF8F5]/85 hover:text-[#FACC15] transition-colors cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-[#FACC15]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#FAF8F5]" />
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
                    className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#FACC15]"
                  />
                  <span className="text-[11px] font-mono tabular-nums text-[#FAF8F5]/80 w-8 text-right">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </span>
                </div>

                <div className="flex items-center gap-3.5 text-xs text-[#FAF8F5]/85">
                  {onSwitchToMobile && (
                    <button
                      onClick={onSwitchToMobile}
                      className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Vista Móvil</span>
                    </button>
                  )}
                  {onOpenQRModal && (
                    <button
                      onClick={onOpenQRModal}
                      className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>QR</span>
                    </button>
                  )}
                  <a
                    href={RADIO_CONFIG.apkDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Instalar App</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
