import React from 'react';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';
import { Radio, QrCode, Smartphone, Download } from 'lucide-react';

interface FooterSectionProps {
  onOpenStreamConfig?: () => void;
  onOpenInstallModal?: () => void;
  onOpenQRModal?: () => void;
  onSwitchToMobile?: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenStreamConfig,
  onOpenInstallModal,
  onOpenQRModal,
  onSwitchToMobile,
}) => {
  return (
    <footer className="bg-[#28040C]/70 backdrop-blur-md border-t border-white/10 py-10 pb-28 text-white/75 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center gap-3">
          <img
            src={FM88_ASSETS.logo}
            alt="FM88 Radio Ñemby 88.3 FM"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-extrabold text-white text-sm tracking-tight font-heading">
              FM88 · SOMOS 88.3 FM
            </span>
            <span className="text-[11px] text-[#FACC15] font-semibold">
              {RADIO_CONFIG.slogan} · {RADIO_CONFIG.city}, {RADIO_CONFIG.country} · Desde 1993
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          {onSwitchToMobile && (
            <button
              onClick={onSwitchToMobile}
              className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1.5 cursor-pointer font-semibold"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Vista Móvil</span>
            </button>
          )}
          {onOpenInstallModal && (
            <button
              onClick={onOpenInstallModal}
              className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1.5 cursor-pointer font-semibold"
            >
              <Download className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Instalar App</span>
            </button>
          )}
          {onOpenQRModal && (
            <button
              onClick={onOpenQRModal}
              className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1.5 cursor-pointer font-semibold"
            >
              <QrCode className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Código QR</span>
            </button>
          )}
          {onOpenStreamConfig && (
            <button
              onClick={onOpenStreamConfig}
              className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1.5 cursor-pointer font-semibold"
            >
              <Radio className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Señal de Audio</span>
            </button>
          )}
        </div>

        <div className="flex flex-col md:items-end gap-1 text-xs">
          <p>
            WhatsApp:{' '}
            <a
              href={`https://wa.me/${RADIO_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#FACC15] font-bold hover:underline tabular-nums"
            >
              {RADIO_CONFIG.whatsappFormatted}
            </a>
          </p>
          <p className="text-white/60">
            &copy; {new Date().getFullYear()} Radio Ñemby 88.3 FM. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
