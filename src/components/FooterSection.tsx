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
    <footer className="bg-[#3A0311]/85 backdrop-blur-md border-t border-white/12 py-10 pb-28 text-[#FAF8F5]/80 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center gap-3">
          <img
            src={FM88_ASSETS.logoCentralWhite}
            alt="FM 88 Radio Ñemby 88.3 FM"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-extrabold text-[#FAF8F5] text-sm tracking-tight font-heading">
              RADIO ÑEMBY 88.3 FM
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
          <a
            href={RADIO_CONFIG.apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FACC15] transition-colors inline-flex items-center gap-1.5 cursor-pointer font-semibold"
          >
            <Download className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>Instalar App</span>
          </a>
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
              <Radio className="w-3.5 h-3.5 text-[#FACC15]" />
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
          <p className="text-[#FAF8F5]/65">
            &copy; {new Date().getFullYear()} Radio Ñemby 88.3 FM. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
