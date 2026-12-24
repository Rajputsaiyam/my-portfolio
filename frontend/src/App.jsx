import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Ticker from './components/Ticker';
import Services from './components/Services';
import Process from './components/Process';
import Niches from './components/Niches';
import Toolbox from './components/Toolbox';
import TrackRecord from './components/TrackRecord';
import Creator from './components/Creator';
import Faq from './components/Faq';
import Enquiry from './components/Enquiry';
import Footer from './components/Footer';
import StickyBar from './components/StickyBar';
import BackToTop from './components/BackToTop';
import { fallbackProjects, fallbackContent } from './data/fallbackPortfolio';
import {
  useTheme,
  useScrollProgress,
  useActiveSection,
  useRevealObserver,
} from './hooks/usePortfolioHooks';

const SECTION_IDS = ['work', 'services', 'process', 'faq'];

export default function App() {
  const { theme, spinning, toggleTheme } = useTheme();
  const { progress, showBackTop } = useScrollProgress();
  const activeId = useActiveSection(SECTION_IDS);
  useRevealObserver(0);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <div className="progress-rail" aria-hidden="true">
        <span id="progress-bar" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <Navbar
        activeId={activeId}
        theme={theme}
        spinning={spinning}
        onToggleTheme={toggleTheme}
      />

      <main id="top">
        <Hero stats={fallbackContent.stats} />
        <Work projects={fallbackProjects} alsoShipped={fallbackContent.alsoShipped} />
        <Ticker />
        <Services services={fallbackContent.services} />
        <Process hireOptions={fallbackContent.hireOptions} processSteps={fallbackContent.processSteps} />
        <Niches niches={fallbackContent.niches} />
        <Toolbox toolbox={fallbackContent.toolbox} />
        <TrackRecord trackRecord={fallbackContent.trackRecord} />
        <Creator />
        <Faq faqs={fallbackContent.faqs} />
        <Enquiry />
      </main>

      <Footer />
      <StickyBar />
      <BackToTop show={showBackTop} />
    </>
  );
}
