import React from 'react';

export const MobileGraphicSvg: React.FC<{ className?: string; idPrefix?: string }> = ({
  className = 'w-full h-full object-cover',
  idPrefix = 'mob',
}) => {
  const mobileEqColumns = [
    { x: 16, bars: 5 },
    { x: 35, bars: 8 },
    { x: 54, bars: 11 },
    { x: 73, bars: 7 },
    { x: 92, bars: 9 },
    { x: 324, bars: 9 },
    { x: 343, bars: 7 },
    { x: 362, bars: 11 },
    { x: 381, bars: 8 },
    { x: 400, bars: 5 },
  ];

  return (
    <svg
      viewBox="0 0 430 932"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${idPrefix}WaveA`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E11D30" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#720612" stopOpacity="0.06" />
        </linearGradient>

        <linearGradient id={`${idPrefix}WaveB`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B030F" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#A30B1A" stopOpacity="0.08" />
        </linearGradient>

        <linearGradient id={`${idPrefix}EqFade`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF2D3F" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#E5192B" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* Ondas fluidas adaptadas al formato vertical móvil */}
      <path
        d="M-30,130 C95,60 215,175 340,105 C395,75 430,90 460,72 L460,-20 L-30,-20 Z"
        fill={`url(#${idPrefix}WaveA)`}
      />
      <path
        d="M-30,520 C110,435 235,585 460,475 L460,940 L-30,940 Z"
        fill={`url(#${idPrefix}WaveB)`}
      />
      <path
        d="M-25,380 C115,320 265,455 455,345"
        fill="none"
        stroke="#FAF8F5"
        strokeWidth="1.2"
        strokeOpacity="0.13"
      />
      <path
        d="M-25,585 C135,515 275,640 455,545"
        fill="none"
        stroke="#FAF8F5"
        strokeWidth="1"
        strokeOpacity="0.1"
      />

      {/* Arcos concéntricos de radio detrás del logo central */}
      <g fill="none" stroke="#FAF8F5">
        <circle cx="215" cy="272" r="112" strokeWidth="1" strokeOpacity="0.09" />
        <circle cx="215" cy="272" r="168" strokeWidth="1" strokeOpacity="0.07" />
        <circle cx="215" cy="272" r="228" strokeWidth="1" strokeOpacity="0.045" />
      </g>

      {/* Columnas simétricas de ecualizador visibles a ambos lados del logo */}
      <g fill={`url(#${idPrefix}EqFade)`}>
        {mobileEqColumns.map((col, colIdx) =>
          Array.from({ length: col.bars }).map((_, rowIdx) => (
            <rect
              key={`${colIdx}-${rowIdx}`}
              x={col.x}
              y={325 - rowIdx * 10}
              width="13"
              height="5.5"
              rx="2"
            />
          ))
        )}
      </g>

      {/* Curvas decorativas inferior derecha en blanco cálido y acento amarillo visibles sobre la barra inferior */}
      <path
        d="M150,874 C255,816 345,808 455,754 L455,874 Z"
        fill="#FAF8F5"
        fillOpacity="0.15"
      />
      <path
        d="M210,874 C295,826 365,820 455,774"
        fill="none"
        stroke="#FACC15"
        strokeWidth="3.5"
        strokeOpacity="0.52"
      />
    </svg>
  );
};

export const AbstractGeometricBg: React.FC = () => {
  const eqColumns = [
    { x: 180, bars: 5 },
    { x: 214, bars: 8 },
    { x: 248, bars: 11 },
    { x: 282, bars: 7 },
    { x: 316, bars: 9 },
    { x: 350, bars: 6 },
    { x: 1090, bars: 6 },
    { x: 1124, bars: 9 },
    { x: 1158, bars: 7 },
    { x: 1192, bars: 11 },
    { x: 1226, bars: 8 },
    { x: 1260, bars: 5 },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden fm-hero-canvas"
    >
      {/* Versión escritorio (>= 768px) */}
      <svg
        viewBox="0 0 1440 900"
        className="hidden md:block w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="waveRibbonA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D11627" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#720612" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="waveRibbonB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B030F" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#A30B1A" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Ondas suaves inspiradas en la muestra visual */}
        <path
          d="M-80,170 C240,60 560,260 920,140 C1180,55 1350,120 1520,75 L1520,-40 L-80,-40 Z"
          fill="url(#waveRibbonA)"
        />
        <path
          d="M-60,640 C260,510 560,760 940,590 C1190,480 1360,570 1520,490 L1520,940 L-60,940 Z"
          fill="url(#waveRibbonB)"
        />
        <path
          d="M-60,360 C320,270 640,470 1040,340 C1240,275 1380,330 1520,285"
          fill="none"
          stroke="#FAF8F5"
          strokeWidth="1.2"
          strokeOpacity="0.1"
        />

        {/* Arcos de radio discretos detrás del centro */}
        <g fill="none" stroke="#FAF8F5">
          <circle cx="720" cy="390" r="240" strokeWidth="1" strokeOpacity="0.07" />
          <circle cx="720" cy="390" r="340" strokeWidth="1" strokeOpacity="0.055" />
          <circle cx="720" cy="390" r="450" strokeWidth="1" strokeOpacity="0.04" />
        </g>

        {/* Silueta simétrica y discreta de barras de ecualizador como en la muestra */}
        <g fill="#E5192B" fillOpacity="0.24">
          {eqColumns.map((col, colIdx) =>
            Array.from({ length: col.bars }).map((_, rowIdx) => (
              <rect
                key={`${colIdx}-${rowIdx}`}
                x={col.x}
                y={465 - rowIdx * 16}
                width="22"
                height="9"
                rx="3"
              />
            ))
          )}
        </g>

        {/* Curvas sutiles inferior derecha en blanco cálido y acento amarillo */}
        <path
          d="M840,920 C1050,820 1240,810 1500,740 L1500,920 Z"
          fill="#FAF8F5"
          fillOpacity="0.1"
        />
        <path
          d="M980,920 C1140,845 1290,835 1500,775"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3"
          strokeOpacity="0.38"
        />
      </svg>

      {/* Versión móvil (< 768px): encuadre vertical completo para no recortar las ondas ni el ecualizador */}
      <MobileGraphicSvg className="w-full h-full object-cover md:hidden" idPrefix="bgMob" />
    </div>
  );
};
