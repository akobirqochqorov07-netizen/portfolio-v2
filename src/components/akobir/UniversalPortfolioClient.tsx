'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { AkobirLangProvider, type AkobirLang } from '@/context/AkobirLangContext';
import { UniversalHeader } from './UniversalHeader';
import { UniversalHero } from './UniversalHero';
import { ScrollExpandAbout } from './ScrollExpandAbout';
import { UniversalAbout } from './UniversalAbout';
import { ExperienceSection } from './ExperienceSection';
import { ProjectsMarquee } from './ProjectsMarquee';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { IntroLoader } from './IntroLoader';

const UniversalServices = dynamic(() => import('./UniversalServices').then((m) => m.UniversalServices), { ssr: false });

const UniversalProjects = dynamic(() => import('./UniversalProjects').then((m) => m.UniversalProjects), { ssr: false });
const UniversalFooter = dynamic(() => import('./UniversalFooter').then((m) => m.UniversalFooter), { ssr: false });
const ContactModal = dynamic(() => import('./ContactModal').then((m) => m.ContactModal), { ssr: false });
const VibePlayer = dynamic(() => import('./VibePlayer').then((m) => m.VibePlayer), { ssr: false });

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
        <UniversalServices onInquire={(serviceName) => handleOpenContact(serviceName)} />
        <ProjectsMarquee />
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
