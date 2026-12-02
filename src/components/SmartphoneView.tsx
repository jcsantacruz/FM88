import React, { useState } from 'react';
import { useRadio } from '../context/RadioContext';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';
import { MobileGraphicSvg } from './AbstractGeometricBg';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  QrCode,
  Radio,
  Calendar,
  MessageCircle,
  Heart,
  Loader2,
  Monitor,
  Clock,
  Mic,
  Download,
} from 'lucide-react';

interface SmartphoneViewProps {
  onOpenInstallModal: () => void;
  onOpenQRModal: () => void;
  onOpenStreamConfig: () => void;
  onSwitchToDesktop?: () => void;
}

export const SmartphoneView: React.FC<SmartphoneViewProps> = ({
  onOpenQRModal,
  onSwitchToDesktop,
}) => {
  const {
    isPlaying,
    isLoading,
    playbackState,
    play,
    togglePlay,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    currentSongTitle,
    currentShow,
    programs,
  } = useRadio();

  const [activeTab, setActiveTab] = useState<'player' | 'schedule' | 'whatsapp'>('player');
  const [loved, setLoved] = useState(false);

  const whatsappBaseUrl = `https://wa.me/${RADIO_CONFIG.whatsappNumber}`;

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
    <div className="min-h-screen text-[#FAF8F5] flex flex-col justify-between max-w-md mx-auto relative overflow-hidden pb-20 fm-hero-canvas">
      {/* Gráfica vertical completa (ondas, arcos, ecualizador simétrico y curvas inferiores) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <MobileGraphicSvg className="w-full h-full object-cover" idPrefix="phoneView" />
      </div>

      {/* Header integrado: pequeño logotipo + FM 88 */}
      <header className="sticky top-0 z-30 bg-[#4A0415]/80 backdrop-blur-md border-b border-white/12 px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 shrink-0">
          <img
            src={FM88_ASSETS.logoCentralWhite}
            alt="Logotipo oficial FM 88"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain shrink-0"
          />
          <span className="text-base font-extrabold tracking-tight text-[#FAF8F5] font-heading whitespace-nowrap">
            FM 88
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={RADIO_CONFIG.apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instalar App"
            className="px-2.5 py-1.5 rounded-full bg-[#FAF8F5]/15 hover:bg-[#FAF8F5]/25 border border-[#FAF8F5]/30 text-[#FAF8F5] text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>Instalar App</span>
          </a>
          {onSwitchToDesktop && (
            <button
              onClick={onSwitchToDesktop}
              title="Vista PC"
              className="px-2.5 py-1.5 rounded-full bg-[#4A0415]/70 hover:bg-white/15 border border-white/20 text-[#FAF8F5] text-[11px] font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Monitor className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>PC</span>
            </button>
          )}
          <button
            onClick={onOpenQRModal}
            aria-label="Código QR"
            className="p-2 rounded-full bg-[#4A0415]/70 border border-[#FACC15]/80 text-[#FACC15] hover:bg-[#FACC15] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 px-4 py-4 overflow-y-auto relative z-10">
        {activeTab === 'player' && (
          <div className="flex flex-col items-center justify-between gap-4 py-1">
            {/* Título + Eslogan exacto centrado al ancho del banner de señal en vivo */}
            <div className="w-full text-center space-y-1">
              <h1 className="w-full text-[clamp(1.9rem,9.4vw,2.85rem)] font-black italic tracking-tight leading-none text-[#FAF8F5] font-heading whitespace-nowrap">
                SOMOS FM 88
              </h1>
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#FAF8F5]/95 text-center">
                LA PRIMERA SIEMPRE
              </p>
              <div className="flex justify-center pt-0.5" aria-hidden="true">
                <svg viewBox="0 0 280 12" className="w-56 sm:w-64 h-2.5">
                  <path
                    d="M10 10 Q140 2 270 10"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                  />
                </svg>
              </div>
            </div>

            {/* Logotipo oficial central con letras blancas 'La Primera Siempre' */}
            <div className="relative flex items-center justify-center py-0.5">
              <div
                aria-hidden="true"
                className="absolute inset-0 scale-110 rounded-full bg-[radial-gradient(circle,rgba(255,245,235,0.16)_0%,rgba(255,255,255,0)_68%)] pointer-events-none"
              />
              <img
                src={FM88_ASSETS.logoCentralWhite}
                alt="FM88 La Primera Siempre - Logo oficial"
                referrerPolicy="no-referrer"
                className={`relative z-10 w-48 h-40 object-contain transition-transform duration-300 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>

            {/* Tarjeta Cristal Rojo Oscuro estilo muestra con cápsula ESCUCHÁ */}
            <div className="w-full fm-glass-card rounded-2xl pt-5 pb-4 px-4 text-center space-y-1.5 relative mt-2">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-block px-5 py-0.5 rounded-full bg-[#FACC15] text-[#111111] text-[11px] font-black uppercase tracking-[0.18em] shadow-sm whitespace-nowrap">
                  ESCUCHÁ
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-extrabold text-[#FAF8F5] truncate px-2 font-heading">
                {isPlaying ? currentSongTitle : 'Señal en Vivo • ÑEMBY FM'}
              </h2>

              <p className="text-xs text-[#FAF8F5]/80 italic truncate">{programLabel}</p>

              {playbackState === 'error' && (
                <button
                  onClick={play}
                  className="text-xs font-extrabold text-[#FACC15] underline underline-offset-4 pt-1 cursor-pointer"
                >
                  CONECTAR AQUI
                </button>
              )}

              <div className="flex items-end justify-center gap-1.5 h-6 pt-2" aria-hidden="true">
                <span className={`w-1.5 h-3.5 bg-[#FAF8F5]/55 rounded-sm ${isPlaying ? 'animate-wave-1' : 'scale-y-35 opacity-65'}`} />
                <span className={`w-1.5 h-5 bg-[#FACC15]/85 rounded-sm ${isPlaying ? 'animate-wave-2' : 'scale-y-50 opacity-75'}`} />
                <span className={`w-1.5 h-4 bg-[#FACC15] rounded-sm ${isPlaying ? 'animate-wave-3' : 'scale-y-60 opacity-75'}`} />
                <span className={`w-1.5 h-6 bg-[#FAF8F5] rounded-sm ${isPlaying ? 'animate-wave-4' : 'scale-y-85 opacity-80'}`} />
                <span className={`w-1.5 h-5 bg-[#FAF8F5] rounded-sm ${isPlaying ? 'animate-wave-5' : 'scale-y-70 opacity-80'}`} />
                <span className={`w-1.5 h-4 bg-[#FACC15] rounded-sm ${isPlaying ? 'animate-wave-2' : 'scale-y-55 opacity-75'}`} />
                <span className={`w-1.5 h-3.5 bg-[#FAF8F5]/55 rounded-sm ${isPlaying ? 'animate-wave-1' : 'scale-y-40 opacity-65'}`} />
              </div>
            </div>

            {/* Controles Principales directamente sobre el fondo institucional */}
            <div className="w-full flex flex-col items-center gap-4 pt-1">
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={() => setLoved(!loved)}
                  aria-label="Me gusta"
                  className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    loved
                      ? 'bg-[#FACC15] border-[#FACC15] text-[#111111]'
                      : 'bg-[#4A0415]/45 border-[#FAF8F5]/35 text-[#FAF8F5] hover:border-[#FACC15]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${loved ? 'fill-current' : ''}`} />
                </button>

                <div className="relative flex items-center justify-center">
                  {isPlaying && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border-2 border-[#FACC15] animate-ring-pulse pointer-events-none"
                    />
                  )}
                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                    className="relative z-10 w-16 h-16 rounded-full bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#111111] flex items-center justify-center shadow-xl transition-transform cursor-pointer"
                  >
                    {isLoading ? (
                      <Loader2 className="w-7 h-7 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-7 h-7 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    )}
                  </button>
                </div>

                <a
                  href={`${whatsappBaseUrl}?text=¡Hola%20FM88%20Somos%2088.3%20FM!%20Quiero%20pedir%20un%20tema:`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Pedidos al WhatsApp"
                  className="w-11 h-11 rounded-full border border-[#FAF8F5]/35 bg-[#4A0415]/45 hover:border-[#FACC15] text-[#FAF8F5] hover:text-[#FACC15] flex items-center justify-center text-lg transition-colors"
                >
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                </a>
              </div>

              {/* Volumen limpio estilo muestra */}
              <div className="w-full max-w-xs flex items-center gap-3 px-2 py-1">
                <button
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                  className="text-[#FAF8F5]/90 hover:text-[#FACC15] cursor-pointer p-1"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-[#FACC15]" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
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
                  className="w-full h-1.5 bg-[#FAF8F5]/25 rounded-lg appearance-none cursor-pointer accent-[#FACC15]"
                />

                <span className="text-xs font-semibold tabular-nums text-[#FAF8F5]/90 w-9 text-right">
                  {Math.round((isMuted ? 0 : volume) * 100)}%
                </span>
              </div>

              {/* Botón WhatsApp principal con texto exacto PEDIDOS AL WHATSAPP */}
              <a
                href={`${whatsappBaseUrl}?text=¡Hola%20FM88%20Somos%2088.3%20FM!%20Quiero%20pedir%20esta%20canción%20en%20vivo:`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-full bg-[#26d367] hover:bg-[#21ba5a] active:scale-[0.99] border border-white/25 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <i
                  className="fa-brands fa-whatsapp text-base text-white"
                  aria-hidden="true"
                />
                <span className="font-bold tracking-wide text-white">PEDIDOS AL WHATSAPP</span>
              </a>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-4 pb-6">
            <div className="text-center py-1">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FACC15]">
                Programación Principal
              </p>
              <h2 className="text-xl font-black text-[#FAF8F5] mt-1 font-heading">
                Nuestros Programas en Vivo
              </h2>
            </div>

            <div className="space-y-6 pt-4">
              {programs.map((prog) => {
                const isCurrent = currentShow?.id === prog.id;

                return (
                  <div
                    key={prog.id}
                    className={`relative fm-glass-card rounded-2xl overflow-visible min-h-[215px] flex flex-col justify-between ${
                      isCurrent ? 'ring-2 ring-[#FACC15]' : ''
                    }`}
                  >
                    <div className="relative z-10 p-4 pr-[146px] flex-1 flex flex-col justify-between space-y-1.5">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold text-[#FACC15] tabular-nums">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>{prog.timeSlot}</span>
                          </span>
                          {isCurrent && <span className="text-[#FAF8F5] font-extrabold">Al aire</span>}
                        </div>

                        <h3 className="text-base font-black text-[#FAF8F5] font-heading leading-tight">
                          {prog.title}
                        </h3>

                        <p className="text-[11px] font-bold text-[#FACC15] flex items-start gap-1 leading-snug">
                          <Mic className="w-3 h-3 shrink-0 mt-0.5" />
                          <span>Con {prog.host}</span>
                        </p>

                        <p className="text-[11px] text-[#FAF8F5]/85 pt-0.5 leading-relaxed">
                          {prog.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-1 text-[10px] font-semibold text-[#FAF8F5]/75">
                        <span>{prog.statusCategory}</span>
                        <span className="text-[#FACC15]">{prog.tags.join(' · ')}</span>
                      </div>
                    </div>

                    <div className="absolute right-0 bottom-0 h-[calc(100%+2.25rem)] w-auto flex items-end justify-end pointer-events-none select-none z-20">
                      <img
                        src={prog.image}
                        alt={`Conductores de ${prog.title}: ${prog.host}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-auto max-w-none object-contain object-bottom rounded-br-2xl drop-shadow-[0_10px_16px_rgba(20,2,6,0.48)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'whatsapp' && (
          <div className="space-y-4 pb-6">
            <div className="fm-glass-card rounded-3xl p-6 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#FACC15] text-[#111111] mx-auto flex items-center justify-center text-2xl">
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              </div>

              <h2 className="text-xl font-black text-[#FAF8F5] font-heading">
                Cabina Radio Ñemby 88.3 FM
              </h2>
              <p className="text-xs text-[#FAF8F5]/80 leading-relaxed">
                Envía tus mensajes, saludos y pedidos de música tropical y cachaca directo a nuestros locutores.
              </p>

              <p className="text-base font-black text-[#FACC15] tabular-nums">
                {RADIO_CONFIG.whatsappFormatted}
              </p>

              <div className="space-y-2.5 pt-1">
                <a
                  href={`${whatsappBaseUrl}?text=¡Hola%20FM88!%20Quiero%20pedir%20una%20canción%20tropical:`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full bg-[#26d367] hover:bg-[#21ba5a] border border-white/25 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <i className="fa-brands fa-whatsapp text-sm text-white" aria-hidden="true" />
                  <span className="font-bold tracking-wide text-white">PEDIDOS AL WHATSAPP</span>
                </a>

                <a
                  href={`${whatsappBaseUrl}?text=¡Hola%20FM88!%20Envío%20un%20saludo%20especial:`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full border border-[#FACC15] text-[#FACC15] hover:bg-[#FACC15] hover:text-[#111111] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Enviar Saludo al Aire</span>
                </a>
              </div>
            </div>

            <div className="fm-glass-card rounded-2xl p-4 space-y-3">
              <h3 className="text-xs font-extrabold text-[#FACC15] uppercase tracking-wider text-center">
                Nuestras Redes Oficiales
              </h3>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={RADIO_CONFIG.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#4A0415]/60 hover:bg-[#4A0415]/80 border border-white/10 text-center flex flex-col items-center gap-1.5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#1877F2] text-white flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-[#FAF8F5]">Facebook</span>
                  <span className="text-[9px] text-[#FAF8F5]/70 truncate w-full">radionemby883</span>
                </a>
                <a
                  href={RADIO_CONFIG.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#4A0415]/60 hover:bg-[#4A0415]/80 border border-white/10 text-center flex flex-col items-center gap-1.5 transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-xl text-white flex items-center justify-center"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                    }}
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-[#FAF8F5]">Instagram</span>
                  <span className="text-[9px] text-[#FAF8F5]/70 truncate w-full">@somos88.3</span>
                </a>
                <a
                  href={RADIO_CONFIG.social.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#4A0415]/60 hover:bg-[#4A0415]/80 border border-white/10 text-center flex flex-col items-center gap-1.5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#000000] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                      <path
                        d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0115.54 3h-3.09v12.4a2.592 2.592 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z"
                        fill="#25F4EE"
                        transform="translate(-0.7 -0.7)"
                      />
                      <path
                        d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0115.54 3h-3.09v12.4a2.592 2.592 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z"
                        fill="#FE2C55"
                        transform="translate(0.7 0.7)"
                      />
                      <path
                        d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0115.54 3h-3.09v12.4a2.592 2.592 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-[#FAF8F5]">TikTok</span>
                  <span className="text-[9px] text-[#FAF8F5]/70 truncate w-full">@somos88.3fm</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Tab Bar cristal rojo oscuro */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40 fm-sticky-glass px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => setActiveTab('player')}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-4 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'player' ? 'text-[#FACC15] font-extrabold' : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
          }`}
        >
          <Radio className="w-5 h-5" />
          <span className="text-[11px] font-bold">En Vivo</span>
        </button>

        <button
          onClick={() => setActiveTab('schedule')}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-4 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'schedule' ? 'text-[#FACC15] font-extrabold' : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[11px] font-bold">Horarios</span>
        </button>

        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-4 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'whatsapp' ? 'text-[#FACC15] font-extrabold' : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[11px] font-bold">Cabina</span>
        </button>
      </nav>
    </div>
  );
};
