import { useEffect, useMemo, useRef, useState } from 'react';
import { navigation } from '../data/navigation';
import { useElasticOverscroll } from '../hooks/useElasticOverscroll';
import { ParticleBurstLayer, useParticleBurst } from '../components/ParticleBurst';
import Navbar from '../components/Navbar';
import FloatingToolbar from '../components/FloatingToolbar';
import Footer from '../components/Footer';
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
  const { bursts, triggerBurst } = useParticleBurst();

  const navItems = useMemo(
    () => navigation.filter((item) => item.showInNav !== false),
    []
  );

  // Subtle vertical elastic overscroll feedback at top/bottom page boundaries
  useElasticOverscroll(pageContentRef);

  // Single unified scroll progress listener shared by Navbar & FloatingToolbar
  useEffect(() => {
    let rafId = null;
    const update = () => {
      rafId = null;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(Math.max(0, Math.min(1, ratio)));
      if (window.scrollY < 160) setActiveSectionId('');
    };
    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Unified IntersectionObserver for active section tracking
  useEffect(() => {
    const targets = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id && window.scrollY >= 160) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -58% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems]);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-paper text-ink theme-surface">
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
      <Navbar activeSectionId={activeSectionId} scrollProgress={scrollProgress} />

      {/* Subtle elastic overscroll container wrapping flowing page content */}
      <div ref={pageContentRef}>
        <main id="main-content">
          <HeroSection onParticleBurst={triggerBurst} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onParticleBurst={triggerBurst} />
          <ExperienceSection />
          <CertificatesSection onParticleBurst={triggerBurst} />
          <EducationSection />
          <ContactSection onParticleBurst={triggerBurst} />
        </main>

        <Footer />
      </div>

      {/* Contextual Floating Quick Toolbar */}
      <FloatingToolbar
        activeSectionId={activeSectionId}
        scrollProgress={scrollProgress}
      />
    </div>
  );
}
