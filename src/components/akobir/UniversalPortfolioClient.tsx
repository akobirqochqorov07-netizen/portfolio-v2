'use client';

import React, { useState } from 'react';
import { AkobirLangProvider, type AkobirLang } from '@/context/AkobirLangContext';
import { UniversalHeader } from './UniversalHeader';
import { UniversalHero } from './UniversalHero';
import { ScrollExpandAbout } from './ScrollExpandAbout';
import { UniversalAbout } from './UniversalAbout';
import { ExperienceSection } from './ExperienceSection';
import { ProjectsMarquee } from './ProjectsMarquee';
import { UniversalServices } from './UniversalServices';
import { UniversalProjects } from './UniversalProjects';
import { UniversalFooter } from './UniversalFooter';
import { ContactModal } from './ContactModal';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { IntroLoader } from './IntroLoader';
import { VibePlayer } from './VibePlayer';

export function UniversalPortfolioClient({ initialLang = 'en' }: { initialLang?: AkobirLang }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Frontend Engineering');

  const handleOpenContact = (service = 'Frontend Engineering') => {
    setSelectedService(service);
    setContactOpen(true);
  };

  return (
    <AkobirLangProvider initialLang={initialLang}>
      <IntroLoader />
      <LiquidGlassFilter />
      <UniversalHeader onOpenContact={() => handleOpenContact()} />
      <main>
        <UniversalHero onOpenContact={() => handleOpenContact()} />
        <ScrollExpandAbout onOpenContact={() => handleOpenContact()} />
        <UniversalAbout onOpenContact={() => handleOpenContact()} />
        <ExperienceSection />
        <ProjectsMarquee />
        <UniversalServices onInquire={(serviceName) => handleOpenContact(serviceName)} />
        <UniversalProjects />
      </main>
      <UniversalFooter onOpenContact={() => handleOpenContact()} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultService={selectedService}
      />
      <VibePlayer />
    </AkobirLangProvider>
  );
}
