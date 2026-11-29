import React, { useState } from 'react';
import { useRadio } from '../context/RadioContext';
import { Radio, X, Check, AlertCircle, RefreshCw } from 'lucide-react';

interface StreamConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StreamConfigModal: React.FC<StreamConfigModalProps> = ({ isOpen, onClose }) => {
  const {
    currentStream,
    availableStreams,
    selectStream,
    setCustomStream,
    customStreamUrl,
    reconnect,
    isLoading,
  } = useRadio();

  const [inputUrl, setInputUrl] = useState(customStreamUrl || '');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) {
      setFeedback('Por favor introduce una URL válida.');
      return;
    }

    if (!inputUrl.startsWith('http://') && !inputUrl.startsWith('https://')) {
      setFeedback('La URL debe comenzar con https:// o http://');
      return;
    }

    setCustomStream(inputUrl.trim());
    setFeedback('¡URL guardada y activada exitosamente!');
    setTimeout(() => {
      setFeedback(null);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#7A060F] border-2 border-[#FFD60A] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#FFD60A]/20 bg-[#58040A]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFD60A] flex items-center justify-center text-[#111111]">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white font-heading">
                Señal de Audio y Transmisión
              </h3>
              <p className="text-xs text-[#FFD60A] font-semibold">
                Radio Ñemby 88.3 FM · FM88
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm text-white">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD60A] mb-3">
              Señales Disponibles
            </p>
            <div className="space-y-2.5">
              {availableStreams.map((stream) => {
                const isSelected = currentStream.id === stream.id;
                return (
                  <button
                    key={stream.id}
                    onClick={() => selectStream(stream.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#58040A] border-[#FFD60A]'
                        : 'bg-[#6B050D] border-white/15 hover:border-[#FFD60A]/50'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-black truncate ${isSelected ? 'text-[#FFD60A]' : 'text-white'}`}>
                          {stream.name}
                        </span>
                        <span className="text-[11px] font-mono text-white/75">{stream.bitrate}</span>
                      </div>
                      <p className="text-xs text-white/80 line-clamp-2">{stream.description}</p>
                      <p className="text-[11px] font-mono text-white/60 truncate">{stream.url}</p>
                    </div>
                    <div className="shrink-0 mt-1">
                      {isSelected ? (
                        <div className="w-6 h-6 rounded-full bg-[#FFD60A] flex items-center justify-center text-[#111111]">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full border border-white/30" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-white/15">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#FFD60A] mb-2 block">
              URL de Streaming Personalizada
            </label>
            <form onSubmit={handleSaveCustom} className="space-y-3">
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://servidor-audio.com/stream"
                className="w-full px-4 py-3 bg-[#58040A] border border-white/20 rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FFD60A] font-mono"
              />

              {feedback && (
                <div className="text-xs text-[#FFD60A] flex items-center gap-1.5 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 bg-[#FFD60A] hover:bg-[#FFE14D] text-[#111111] text-xs font-black rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Guardar y Activar</span>
                </button>
                <button
                  type="button"
                  onClick={reconnect}
                  disabled={isLoading}
                  className="py-2.5 px-4 bg-[#FF6B00] hover:bg-[#EA580C] text-white text-xs font-black rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Reconectar</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#58040A] border-t border-[#FFD60A]/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white text-[#111111] hover:bg-[#FFD60A] text-xs font-black transition-colors cursor-pointer"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
};
