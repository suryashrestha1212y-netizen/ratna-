import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PagePreloader } from './components/PagePreloader';
import { ScrollProgressRule } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RepairExplorerSection } from './components/RepairExplorerSection';
import { ServiceDiscoverySection } from './components/ServiceDiscoverySection';
import { RepairRequestSection } from './components/RepairRequestSection';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedProblem, setPreselectedProblem] = useState<string>('');

  const handleSelectProblemFromHotspot = (hotspotTitle: string) => {
    const map: Record<string, string> = {
      'TV Display': 'Display issue',
      'LED Backlight': 'Backlight issue',
      Mainboard: 'Motherboard issue',
      'Power Supply': 'No power',
      Connectivity: 'Motherboard issue',
    };
    setPreselectedProblem(map[hotspotTitle] || 'Other');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-950 flex flex-col">
        <PagePreloader />
        <ScrollProgressRule />
        <Navbar />
        <main className="flex-1">
          <HeroSection onSelectHotspotRequest={handleSelectProblemFromHotspot} />
          <RepairExplorerSection onRequestService={setPreselectedProblem} />
          <ServiceDiscoverySection onSelectServiceForRequest={setPreselectedProblem} />
          <RepairRequestSection preselectedProblem={preselectedProblem} />
          <GallerySection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
