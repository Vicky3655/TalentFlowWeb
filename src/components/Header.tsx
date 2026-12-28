import { useEffect } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { APP_LINKS } from '../data/content';
import { BrandMark, GoogleMeetMark } from './BrandMark';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'pathways', label: 'Pathways', href: '#pathways' },
  { id: 'kids', label: 'Kids', href: '#kids' },
  { id: 'how-it-works', label: 'How it works', href: '#how-it-works' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

interface HeaderProps {
  activeSection: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onNavigateHome: () => void;
}

export function Header({
  activeSection,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onNavigateHome,
}: HeaderProps) {
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMenu();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, onCloseMenu]);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 md:px-8">
        <header
          aria-label="Primary"
          className="pointer-events-auto mx-auto flex w-full max-w-[1240px] items-center justify-between gap-8 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-nav)] px-4 py-2 backdrop-blur-md md:px-6"
        >
          {/* Zone 1: Brand icon and wordmark pushed to the extreme left */}
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome();
              onCloseMenu();
            }}
            aria-label="TalentFlow home"
            className="focus-ring shrink-0 rounded-lg py-1 transition-opacity duration-300 transition-editorial hover:opacity-80"
          >
            <BrandMark />
          </a>

          {/* Zone 2: Centered concise single line navigation links */}
          <nav
            aria-label="Main sections"
            className="relative z-10 hidden items-center gap-8 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`title-4 focus-ring relative shrink-0 whitespace-nowrap rounded-lg py-1 transition-colors duration-300 transition-editorial ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[var(--action-primary)] transition-opacity duration-300 transition-editorial ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action pushed to the extreme right + mobile toggle */}
          <div className="relative z-10 flex shrink-0 items-center gap-2">
            <a
              href={APP_LINKS.talentFlow}
              target="_blank"
              rel="noopener noreferrer"
              className="button-sm focus-ring hidden shrink-0 whitespace-nowrap rounded-lg bg-[var(--action-primary)] px-4 py-2 text-white transition-[background-color,transform] duration-300 transition-editorial hover:bg-[var(--action-primary-hover)] active:scale-[0.98] md:inline-flex md:items-center md:justify-center"
            >
              Start learning
            </a>

            <button
              type="button"
              onClick={onToggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="focus-ring relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-primary)] text-[var(--text-primary)] transition-[background-color,transform] duration-300 transition-editorial hover:bg-[var(--surface-primary-hover)] active:scale-[0.98] md:hidden"
            >
              <span className="sr-only">
                {menuOpen ? 'Close menu' : 'Open menu'}
              </span>
              <span
                aria-hidden="true"
                className="relative flex h-4 w-5 flex-col items-center justify-center"
              >
                <span
                  className="block h-[2px] w-5 rounded-full bg-current transition-transform duration-500 transition-editorial"
                  style={{
                    transform: menuOpen
                      ? 'translateY(1px) rotate(45deg)'
                      : 'translateY(-4px) rotate(0deg)',
                  }}
                />
                <span
                  className="block h-[2px] w-5 rounded-full bg-current transition-transform duration-500 transition-editorial"
                  style={{
                    transform: menuOpen
                      ? 'translateY(-1px) rotate(-45deg)'
                      : 'translateY(4px) rotate(0deg)',
                  }}
                />
              </span>
            </button>
          </div>
        </header>
      </div>

      {/* Full height blurred mobile navigation panel */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[var(--surface-drawer)] px-6 pb-10 pt-28 backdrop-blur-xl transition-opacity duration-500 transition-editorial md:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <GoogleMeetMark size={20} />
              <div className="flex flex-col">
                <span className="caption-3 text-[var(--text-primary)]">
                  Live classes on Google Meet
                </span>
                <span className="caption-5 text-[var(--text-secondary)]">
                  Connected on mobile and web
                </span>
              </div>
            </div>
          </div>

          <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-3">
          {NAV_ITEMS.map((item, index) => {
            const delayMs = Math.min(index * 60, 240);
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={onCloseMenu}
                aria-current={isActive ? 'page' : undefined}
                className={`mobile-nav-item title-1 focus-ring flex min-h-24 flex-col justify-between rounded-2xl border p-4 transition-[opacity,transform,color,background-color] duration-500 transition-editorial ${
                  isActive
                    ? 'border-[var(--border-action-primary)] bg-[var(--surface-info-subtle)] text-[var(--text-info)]'
                    : 'border-[var(--border-primary)] bg-[var(--surface-primary)] text-[var(--text-primary)] hover:bg-[var(--surface-primary-hover)]'
                }`}
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateY(0)' : 'translateY(24px)',
                  transitionDelay: menuOpen ? `${delayMs}ms` : '0ms',
                }}
              >
                <span className="font-mono-data caption-5 text-[var(--text-tertiary)]">
                  0{index + 1}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
          </nav>
        </div>

        <div
          className="mobile-nav-item relative z-10 grid grid-cols-2 gap-3 transition-[opacity,transform] duration-500 transition-editorial"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'translateY(0)' : 'translateY(24px)',
            transitionDelay: menuOpen ? '300ms' : '0ms',
          }}
        >
          <a
            href={APP_LINKS.talentFlow}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onCloseMenu}
            className="button-sm focus-ring flex min-h-12 items-center justify-center rounded-xl bg-[var(--action-primary)] px-3 py-2 text-center text-white transition-[background-color,transform] duration-300 transition-editorial hover:bg-[var(--action-primary-hover)] active:scale-[0.98]"
          >
            Start learning
          </a>
          <a
            href={APP_LINKS.talentFlowKids}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onCloseMenu}
            className="button-sm focus-ring flex min-h-12 items-center justify-center gap-1 rounded-xl border border-[var(--border-primary)] bg-[var(--surface-primary)] px-3 py-2 text-center text-[var(--text-primary)] transition-colors duration-300 transition-editorial hover:bg-[var(--surface-primary-hover)]"
          >
            <span>TalentFlow Kids</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" className="shrink-0" />
          </a>
        </div>
      </div>
    </>
  );
}
