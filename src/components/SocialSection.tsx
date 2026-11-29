import React from 'react';
import { RADIO_CONFIG } from '../config/radioConfig';
import { ArrowUpRight } from 'lucide-react';

export const SocialSection: React.FC = () => {
  return (
    <section id="redes" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto fm-glass-card rounded-3xl p-8 sm:p-10 text-center">
        <div className="space-y-2 max-w-xl mx-auto">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FACC15]">
            Comunidad FM88
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black text-[#FAF8F5] tracking-tight font-heading"
            style={{ textWrap: 'balance' }}
          >
            Síguenos en nuestras redes oficiales
          </h2>
          <p className="text-[#FAF8F5]/80 text-sm sm:text-base">
            Sorteos, transmisiones especiales y videos de cabina de Radio Ñemby 88.3 FM.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8 max-w-3xl mx-auto">
          {/* Facebook Oficial (#1877F2) */}
          <a
            href={RADIO_CONFIG.social.facebook}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-2xl bg-[#4A0415]/55 hover:bg-[#4A0415]/75 border border-white/15 hover:border-[#FACC15]/60 flex flex-col items-center gap-2.5 group transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
              </svg>
            </div>
            <span className="font-bold text-base text-[#FAF8F5] flex items-center gap-1">
              <span>Facebook</span>
              <ArrowUpRight className="w-4 h-4 text-[#FACC15] opacity-80 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="text-xs font-semibold text-[#FAF8F5]/75">radionemby883</span>
          </a>

          {/* Instagram Oficial */}
          <a
            href={RADIO_CONFIG.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-2xl bg-[#4A0415]/55 hover:bg-[#4A0415]/75 border border-white/15 hover:border-[#FACC15]/60 flex flex-col items-center gap-2.5 group transition-colors"
          >
            <div
              className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105"
              style={{
                background:
                  'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
              }}
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
            <span className="font-bold text-base text-[#FAF8F5] flex items-center gap-1">
              <span>Instagram</span>
              <ArrowUpRight className="w-4 h-4 text-[#FACC15] opacity-80 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="text-xs font-semibold text-[#FAF8F5]/75">@somos88.3</span>
          </a>

          {/* TikTok Oficial */}
          <a
            href={RADIO_CONFIG.social.tiktok}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-2xl bg-[#4A0415]/55 hover:bg-[#4A0415]/75 border border-white/15 hover:border-[#FACC15]/60 flex flex-col items-center gap-2.5 group transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#000000] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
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
            <span className="font-bold text-base text-[#FAF8F5] flex items-center gap-1">
              <span>TikTok</span>
              <ArrowUpRight className="w-4 h-4 text-[#FACC15] opacity-80 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="text-xs font-semibold text-[#FAF8F5]/75">@somos88.3fm</span>
          </a>
        </div>
      </div>
    </section>
  );
};
