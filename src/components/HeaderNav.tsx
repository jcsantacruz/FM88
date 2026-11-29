import React, { useState, useEffect } from 'react';
import { useRadio } from '../context/RadioContext';
import { FM88_ASSETS } from '../config/radioConfig';
import { Play, Pause, Menu, X } from 'lucide-react';

export const HeaderNav: React.FC = () => {
  const { isPlaying, togglePlay } = useRadio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'inicio' | 'programacion' | 'pedidos' | 'redes'>('inicio');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections: Array<'inicio' | 'programacion' | 'pedidos' | 'redes'> = [
        'inicio',
        'pedidos',
        'programacion',
        'redes',
      ];
      const scrollPos = window.scrollY + 140;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: Array<{ id: 'inicio' | 'programacion' | 'pedidos' | 'redes'; label: string }> = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'programacion', label: 'Programación' },
    { id: 'pedidos', label: 'Cabina' },
    { id: 'redes', label: 'Redes' },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#28040C]/80 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zona 1: Logotipo FM88 integrado sobre el lienzo */}
        <a href="#inicio" className="flex items-center gap-3 whitespace-nowrap shrink-0 group">
          <img
            src={FM88_ASSETS.logo}
            alt="FM88 Radio Ñemby 88.3 FM"
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-lg font-extrabold tracking-tight text-white font-heading whitespace-nowrap">
            FM<span className="text-[#FACC15]">88</span>
          </span>
        </a>

        {/* Zona 2: Enlaces limpios con indicador amarillo activo */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-white">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#FACC15] text-[#FACC15]'
                    : 'border-transparent text-white/85 hover:text-white hover:border-[#FACC15]/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zona 3: 1 Acción principal sutil */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={togglePlay}
            className="bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#111111] px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pausar' : 'Escuchar'}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden text-white hover:text-[#FACC15] p-2 rounded-lg cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#28040C]/95 backdrop-blur-lg border-b border-white/10 px-6 py-5 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                setActiveSection(item.id);
                closeMobileMenu();
              }}
              className={`text-base font-semibold py-1.5 border-l-0 ${
                activeSection === item.id ? 'text-[#FACC15]' : 'text-white/90 hover:text-[#FACC15]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
