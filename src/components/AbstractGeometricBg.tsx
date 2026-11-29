import React from 'react';

export const AbstractGeometricBg: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden fm-hero-canvas"
    >
      <svg
        viewBox="0 0 1440 900"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Cápsula 1: naranja a carmesí translúcido */}
          <linearGradient id="capGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#A30B1A" stopOpacity="0.06" />
          </linearGradient>

          {/* Cápsula 2: amarillo dorado a naranja */}
          <linearGradient id="capGradB" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#D93800" stopOpacity="0.04" />
          </linearGradient>

          {/* Cápsula 3: burdeos luminoso */}
          <linearGradient id="capGradC" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5500" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#4A0415" stopOpacity="0.05" />
          </linearGradient>

          {/* Patrón Halftone Amarillo */}
          <pattern id="halftoneYellow" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2.1" fill="#FACC15" fillOpacity="0.45" />
          </pattern>

          {/* Patrón Halftone Naranja Brillante */}
          <pattern id="halftoneOrange" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2.2" fill="#FF7A00" fillOpacity="0.52" />
          </pattern>
        </defs>

        {/* Halftone grids asimétricos */}
        <rect
          x="70"
          y="110"
          width="220"
          height="160"
          fill="url(#halftoneYellow)"
          transform="rotate(-12 180 190)"
        />
        <rect
          x="1080"
          y="540"
          width="260"
          height="190"
          fill="url(#halftoneOrange)"
          transform="rotate(14 1210 635)"
        />
        <circle cx="1290" cy="170" r="95" fill="url(#halftoneYellow)" opacity="0.65" />

        {/* Cápsulas redondeadas inclinadas a 45 grados */}
        <g transform="rotate(-45 240 240)">
          <rect x="60" y="130" width="380" height="86" rx="43" fill="url(#capGradA)" />
          <rect
            x="160"
            y="250"
            width="280"
            height="54"
            rx="27"
            fill="url(#capGradB)"
            stroke="#FACC15"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
        </g>

        <g transform="rotate(-45 1160 320)">
          <rect x="930" y="210" width="440" height="104" rx="52" fill="url(#capGradB)" />
          <rect x="980" y="345" width="310" height="62" rx="31" fill="url(#capGradC)" />
        </g>

        <g transform="rotate(-45 840 760)">
          <rect x="640" y="690" width="420" height="84" rx="42" fill="url(#capGradA)" />
        </g>

        {/* Arcos circulares delgados */}
        <circle
          cx="1240"
          cy="180"
          r="210"
          fill="none"
          stroke="#FACC15"
          strokeWidth="1.4"
          strokeOpacity="0.34"
        />
        <circle
          cx="1240"
          cy="180"
          r="275"
          fill="none"
          stroke="#FF7A00"
          strokeWidth="1.2"
          strokeOpacity="0.28"
          strokeDasharray="10 14"
        />
        <circle
          cx="150"
          cy="740"
          r="240"
          fill="none"
          stroke="#FACC15"
          strokeWidth="1.3"
          strokeOpacity="0.24"
        />
        <circle
          cx="150"
          cy="740"
          r="175"
          fill="none"
          stroke="#FB923C"
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />

        {/* Líneas finas diagonales en naranja y amarillo */}
        <line
          x1="-40"
          y1="420"
          x2="420"
          y2="-40"
          stroke="#FACC15"
          strokeWidth="1.5"
          strokeOpacity="0.38"
        />
        <line
          x1="20"
          y1="470"
          x2="480"
          y2="10"
          stroke="#FB923C"
          strokeWidth="1.2"
          strokeOpacity="0.32"
        />
        <line
          x1="960"
          y1="920"
          x2="1480"
          y2="400"
          stroke="#FACC15"
          strokeWidth="1.5"
          strokeOpacity="0.32"
        />
        <line
          x1="1040"
          y1="940"
          x2="1520"
          y2="460"
          stroke="#FF7A00"
          strokeWidth="1.2"
          strokeOpacity="0.28"
        />
      </svg>
    </div>
  );
};
