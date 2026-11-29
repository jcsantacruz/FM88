import React, { useState, useEffect } from 'react';
import { RadioProvider } from './context/RadioContext';
import { AbstractGeometricBg } from './components/AbstractGeometricBg';
import { HeaderNav } from './components/HeaderNav';
import { HeroPlayerSection } from './components/HeroPlayerSection';
import { WhatsAppCabinaSection } from './components/WhatsAppCabinaSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SocialSection } from './components/SocialSection';
import { FooterSection } from './components/FooterSection';
import { StickyPlayer } from './components/StickyPlayer';
import { SmartphoneView } from './components/SmartphoneView';
import { StreamConfigModal } from './components/StreamConfigModal';
import { PWAInstallModal } from './components/PWAInstallModal';
import { QRCodeModal } from './components/QRCodeModal';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile;
}

function RadioAppContent() {
  const isMobileDevice = useIsMobile();
  const [viewMode, setViewMode] = useState<'auto' | 'mobile' | 'desktop'>('auto');
  const [isStreamConfigOpen, setIsStreamConfigOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  const showMobileLayout = viewMode === 'mobile' || (viewMode === 'auto' && isMobileDevice);

  return (
    <div className="min-h-screen text-white antialiased font-sans selection:bg-[#FACC15] selection:text-[#111111] flex flex-col relative overflow-x-hidden">
      {/* Lienzo inmersivo con degradado diagonal y formas vectoriales SVG */}
      <AbstractGeometricBg />

      {showMobileLayout ? (
        <div className="w-full relative z-10">
          <SmartphoneView
            onOpenInstallModal={() => setIsInstallModalOpen(true)}
            onOpenQRModal={() => setIsQRModalOpen(true)}
            onOpenStreamConfig={() => setIsStreamConfigOpen(true)}
            onSwitchToDesktop={() => setViewMode('desktop')}
          />
        </div>
      ) : (
        <div className="w-full flex flex-col min-h-screen relative z-10">
          <HeaderNav />

          <main className="flex-1">
            <HeroPlayerSection
              onOpenInstallModal={() => setIsInstallModalOpen(true)}
              onOpenQRModal={() => setIsQRModalOpen(true)}
              onSwitchToMobile={() => setViewMode('mobile')}
            />

            <WhatsAppCabinaSection />

            <ScheduleSection />

            <SocialSection />
          </main>

          <FooterSection
            onOpenStreamConfig={() => setIsStreamConfigOpen(true)}
            onOpenInstallModal={() => setIsInstallModalOpen(true)}
            onOpenQRModal={() => setIsQRModalOpen(true)}
            onSwitchToMobile={() => setViewMode('mobile')}
          />

          <StickyPlayer />
        </div>
      )}

      <StreamConfigModal
        isOpen={isStreamConfigOpen}
        onClose={() => setIsStreamConfigOpen(false)}
      />

      <PWAInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />

      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <RadioProvider>
      <RadioAppContent />
    </RadioProvider>
  );
}
