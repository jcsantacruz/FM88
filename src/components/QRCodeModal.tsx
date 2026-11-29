import React, { useState } from 'react';
import { X, QrCode, Copy, Check, Smartphone } from 'lucide-react';
import { FM88Logo } from './CupidoLogo';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(currentUrl)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-sm bg-[#7A060F] border-2 border-[#FFD60A] rounded-3xl p-5 shadow-2xl text-center space-y-4">
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex justify-center pt-1">
          <FM88Logo size="sm" variant="icon-only" />
        </div>

        <div>
          <h3 className="text-lg font-black text-white font-heading">
            Escuchar FM88 en tu Teléfono
          </h3>
          <p className="text-xs text-[#FFD60A] font-semibold">
            Radio Ñemby 88.3 FM · ¡La Primera... Siempre!
          </p>
        </div>

        <div className="p-3 bg-white rounded-2xl max-w-[220px] mx-auto shadow-xl flex flex-col items-center">
          <img
            src={qrImageUrl}
            alt="Código QR FM88 Radio Ñemby"
            referrerPolicy="no-referrer"
            className="w-48 h-48 rounded-lg"
          />
          <div className="flex items-center gap-1 text-[11px] text-[#111111] font-black mt-1.5">
            <QrCode className="w-3.5 h-3.5 text-[#B80C18]" />
            <span>Escanea con tu cámara</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-1.5 bg-[#58040A] border border-white/15 rounded-xl">
          <span className="text-xs font-mono text-white/85 truncate flex-1 px-2 select-all">
            {currentUrl}
          </span>
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-[#FFD60A] hover:bg-[#FFE14D] text-[#111111] text-xs font-black flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
          >
            {copied ? (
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

        <div className="p-3 rounded-2xl bg-[#58040A] border border-white/10 text-left text-[11px] text-white/85 flex items-start gap-2">
          <Smartphone className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" />
          <p className="leading-snug">
            Escanea el código desde Android o iPhone y añade Radio Ñemby 88.3 FM a tu pantalla de inicio.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-white hover:bg-[#FFD60A] text-[#111111] text-xs font-black transition-colors cursor-pointer"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
