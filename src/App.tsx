import { useCallback, useEffect, useState } from 'react';
import { Header, NAV_ITEMS } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PathwaysSection } from './components/PathwaysSection';
import { KidsSpotlightSection } from './components/KidsSpotlightSection';
import { ProcessProofFaqSection } from './components/ProcessProofFaqSection';
import {
  InquiryFooter,
  LegalModal,
  NotFoundView,
} from './components/InquiryFooter';

const VALID_HASHES = new Set([
  '',
  '#',
  '#top',
  '#pathways',
  '#kids',
  '#how-it-works',
  '#faq',
  '#main-content',
]);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('pathways');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !VALID_HASHES.has(window.location.hash);
  });

  // Enforce concise browser tab title on mount
  useEffect(() => {
    document.title = 'TalentFlow';
  }, []);

  // Listen for unknown hash routes to render the branded 404 screen
  useEffect(() => {
    const onHashChange = () => {
      setIsNotFound(!VALID_HASHES.has(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track active navigation section with IntersectionObserver
  useEffect(() => {
    if (isNotFound) return;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleNavigateHome = useCallback(() => {
    window.history.replaceState(null, '', '#top');
    setIsNotFound(false);
    setActiveSection('pathways');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (isNotFound) {
    return <NotFoundView onReturnHome={handleNavigateHome} />;
  }

  return (
    <div className="min-h-screen bg-[var(--surface-primary)] text-[var(--text-primary)]">
      {/* Keyboard skip link */}
      <a
        href="#main-content"
        className="button-sm focus-ring sr-only fixed left-4 top-4 z-[60] rounded-lg bg-[var(--action-primary)] px-3 py-2 text-white focus:not-sr-only"
      >
        Skip to content
      </a>

      <Header
        activeSection={activeSection}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onNavigateHome={handleNavigateHome}
      />

      <main id="main-content">
        <HeroSection />
        <PathwaysSection />
        <KidsSpotlightSection />
        <ProcessProofFaqSection />
      </main>

      <InquiryFooter onOpenLegal={setLegalDoc} />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
