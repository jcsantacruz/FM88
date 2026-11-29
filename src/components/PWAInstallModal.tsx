import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { FM88_ASSETS, RADIO_CONFIG } from '../config/radioConfig';
import { Download, Share2, PlusSquare, X, QrCode, Copy, Check } from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, install } = usePWAInstall();
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : RADIO_CONFIG.website;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(currentUrl)}`;

  const handleInstallClick = async () => {
    const success = await install();
    if (success) {
      onClose();
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#7A060F] border-2 border-[#FFD60A] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#FFD60A]/20 bg-[#58040A]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white p-1 border border-[#FFD60A] flex items-center justify-center">
              <img
                src={FM88_ASSETS.logo}
                alt="FM88"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Instalar App FM88</h3>
              <p className="text-[11px] text-[#FFD60A] font-semibold">
                Radio Ñemby 88.3 FM en tu celular
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-center">
          {isInstallable && (
            <button
              onClick={handleInstallClick}
              className="w-full py-3.5 px-4 rounded-2xl bg-[#FFD60A] hover:bg-[#FFE14D] text-[#111111] text-sm font-black flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Instalar ahora en este dispositivo</span>
            </button>
          )}

          <div className="p-4 rounded-2xl bg-white flex flex-col items-center justify-center max-w-[210px] mx-auto shadow-lg">
            <img
              src={qrCodeUrl}
              alt="QR para instalar FM88"
              referrerPolicy="no-referrer"
              className="w-40 h-40 rounded-lg"
            />
            <span className="text-[11px] font-black text-[#111111] mt-2 flex items-center gap-1">
              <QrCode className="w-3.5 h-3.5 text-[#B80C18]" />
              <span>Escanea con tu cámara</span>
            </span>
          </div>

          <div className="flex items-center gap-2 p-2 bg-[#58040A] border border-white/15 rounded-xl text-left">
            <span className="text-[11px] font-mono text-white/85 truncate flex-1 px-2 select-all">
              {currentUrl}
            </span>
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg bg-[#FFD60A] hover:bg-[#FFE14D] text-[#111111] text-xs font-black flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2.5 text-left text-xs">
            <div className="p-3.5 rounded-2xl bg-[#58040A] border border-[#FFD60A]/25 space-y-1.5">
              <p className="font-black text-[#FFD60A]">Android (Google Chrome)</p>
              <p className="text-white/85 leading-relaxed">
                Abre los 3 puntos (⋮) arriba a la derecha y toca{' '}
                <strong>"Instalar aplicación"</strong> o <strong>"Añadir a pantalla de inicio"</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#58040A] border border-[#FFD60A]/25 space-y-1.5">
              <p className="font-black text-[#FFD60A]">iPhone / iPad (Safari)</p>
              <p className="text-white/85 leading-relaxed">
                Toca <Share2 className="w-3.5 h-3.5 inline text-[#FFD60A]" /> <strong>Compartir</strong>{' '}
                y luego <PlusSquare className="w-3.5 h-3.5 inline text-[#FFD60A]" />{' '}
                <strong>"Añadir a pantalla de inicio"</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#58040A] border-t border-[#FFD60A]/20 flex items-center justify-between">
          <span className="text-[11px] text-white/75">FM88 · Radio Ñemby 88.3 FM</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white text-[#111111] hover:bg-[#FFD60A] text-xs font-black transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
