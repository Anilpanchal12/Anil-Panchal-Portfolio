import { useEffect, useMemo, useRef, useState } from 'react';
import { navigation } from '../data/navigation';
import { useElasticOverscroll } from '../hooks/useElasticOverscroll';
import { ParticleBurstLayer, useParticleBurst } from '../components/ParticleBurst';
import Navbar from '../components/Navbar';
import FloatingToolbar from '../components/FloatingToolbar';
import Footer from '../components/Footer';
import FancyFluidCursor from '../components/ui/FancyFluidCursor';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ProjectsSection from '../sections/ProjectsSection';
import ExperienceSection from '../sections/ExperienceSection';
import CertificatesSection from '../sections/CertificatesSection';
import EducationSection from '../sections/EducationSection';
import ContactSection from '../sections/ContactSection';

export default function PortfolioPage() {
  const pageContentRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('');
  const manualNavRef = useRef({ targetId: '', until: 0 });
  const { bursts, triggerBurst } = useParticleBurst();

  const navItems = useMemo(
    () => navigation.filter((item) => item.showInNav !== false),
    []
  );

  // Subtle vertical elastic overscroll feedback at top/bottom page boundaries
  useElasticOverscroll(pageContentRef);

  // Single unified rAF-gated scroll listener for reading progress + instant active section tracking
  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    let rafId = null;
    let lastActive = '';

    const releaseManualLock = () => {
      manualNavRef.current.until = 0;
    };

    const compute = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - vh;
      const ratio = docHeight > 0 ? scrollY / docHeight : 0;
      setScrollProgress(Math.max(0, Math.min(1, ratio)));

      // Respect brief lock after clicking a navbar link so intermediate sections don't flicker
      if (performance.now() < manualNavRef.current.until) {
        const lockedId = manualNavRef.current.targetId;
        if (lockedId !== lastActive) {
          lastActive = lockedId;
          setActiveSectionId(lockedId);
        }
        return;
      }

      if (sections.length === 0) return;

      // Clear active pill near top of Hero
      const firstTop = sections[0].getBoundingClientRect().top;
      let nextId = '';
      if (scrollY >= 80 && firstTop <= vh * 0.42) {
        // Pick the last section whose top has crossed the 32% viewport reading line
        const triggerY = Math.min(vh * 0.34, 260);
        for (let i = 0; i < sections.length; i += 1) {
          if (sections[i].getBoundingClientRect().top <= triggerY) {
            nextId = sections[i].id;
          }
        }
        // Always highlight the last section when scrolled near the bottom
        if (docHeight > 0 && scrollY >= docHeight - 56) {
          nextId = sections[sections.length - 1].id;
        }
      }

      if (nextId !== lastActive) {
        lastActive = nextId;
        setActiveSectionId(nextId);
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(compute);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('wheel', releaseManualLock, { passive: true });
    window.addEventListener('touchmove', releaseManualLock, { passive: true });
    compute();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', releaseManualLock);
      window.removeEventListener('touchmove', releaseManualLock);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [navItems]);

  const handleSelectSection = (id) => {
    const targetId = id === 'home' ? '' : id;
    manualNavRef.current = { targetId, until: performance.now() + 750 };
    setActiveSectionId(targetId);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--page-bg)] text-ink">
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-accent-contrast"
      >
        Skip to main content
      </a>

      {/* Global ephemeral particle feedback layer */}
      <ParticleBurstLayer bursts={bursts} />

      {/* Top Navigation with integrated reading progress rule */}
      <Navbar
        activeSectionId={activeSectionId}
        scrollProgress={scrollProgress}
        onSelectSection={handleSelectSection}
      />

      {/* Subtle elastic overscroll container wrapping flowing page content */}
      <div ref={pageContentRef} className="relative z-10">
        <main id="main-content">
          <HeroSection onParticleBurst={triggerBurst} />
          <div className="relative z-10 bg-[var(--page-bg)]">
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <CertificatesSection onParticleBurst={triggerBurst} />
            <EducationSection />
            <ContactSection onParticleBurst={triggerBurst} />
          </div>
        </main>

        <Footer />
      </div>

      {/* Contextual Floating Quick Toolbar */}
      <FloatingToolbar
        activeSectionId={activeSectionId}
        scrollProgress={scrollProgress}
      />

      {/* Interactive theme-aware fluid cursor (desktop fine-pointer only, non-blocking) */}
      <FancyFluidCursor />
    </div>
  );
}
