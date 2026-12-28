import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  GooglePlayLogo,
  X,
} from '@phosphor-icons/react';
import { APP_LINKS, LEGAL_CONTENT, PLAY_STORE_APPS } from '../data/content';
import { BrandMark } from './BrandMark';
import { RevealOnScroll } from './MotionPrimitives';

interface InquiryFooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function InquiryFooter({ onOpenLegal }: InquiryFooterProps) {
  return (
    <>
      {/* Honest Coming Soon to Google Play Store Strip */}
      <section
        aria-labelledby="play-store-heading"
        className="bg-[var(--surface-primary-subtle)] py-16 md:py-20"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <RevealOnScroll>
            <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-6 md:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="flex flex-col gap-3 lg:col-span-6">
                  <span className="inline-flex items-center gap-2 caption-3 text-[var(--text-info)]">
                    <GooglePlayLogo size={18} weight="regular" aria-hidden="true" />
                    <span>Google Play Store · In development</span>
                  </span>
                  <h2
                    id="play-store-heading"
                    className="heading-4 max-w-[520px] text-[var(--text-primary)]"
                  >
                    Native Android apps are on the way
                  </h2>
                  <p className="body-3 max-w-[50ch] text-[var(--text-secondary)]">
                    Both TalentFlow and TalentFlow Kids run live in your browser
                    today. Our developers are actively working to bring both apps
                    to the Google Play Store soon. Neither app is available on
                    Google Play yet.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
                  {PLAY_STORE_APPS.map((app) => (
                    <a
                      key={app.id}
                      href={app.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`button-sm focus-ring inline-flex min-h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-3 text-center transition-[background-color,transform] duration-300 transition-editorial active:scale-[0.98] sm:gap-2 sm:px-5 ${
                        app.id === 'talentflow'
                          ? 'bg-[var(--action-primary)] text-white hover:bg-[var(--action-primary-hover)]'
                          : 'border border-[var(--border-primary-strong)] bg-[var(--surface-primary)] text-[var(--text-primary)] hover:bg-[var(--surface-primary-hover)]'
                      }`}
                    >
                      <span>{app.name}</span>
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" className="shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Structured 4 column editorial footer */}
      <footer className="bg-[var(--surface-primary)] py-14">
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <div className="h-px w-full bg-[var(--border-primary)]" />

          <div className="grid grid-cols-2 gap-6 py-10 sm:gap-8 lg:grid-cols-4">
            <div className="flex flex-col gap-3">
              <a
                href="#top"
                aria-label="TalentFlow home"
                className="focus-ring w-fit rounded-lg"
              >
                <BrandMark />
              </a>
              <p className="caption-2 max-w-[260px] text-[var(--text-secondary)]">
                Connected courses, Google Meet sessions, and assignments built to
                keep instructors and students learning outside school.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="caption-3 text-[var(--text-primary)]">Explore</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href="#pathways"
                    className="caption-2 focus-ring rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    Pathways
                  </a>
                </li>
                <li>
                  <a
                    href="#kids"
                    className="caption-2 focus-ring rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    TalentFlow Kids
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="caption-2 focus-ring rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="caption-2 focus-ring rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="caption-3 text-[var(--text-primary)]">Live apps</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href={APP_LINKS.talentFlow}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="caption-2 focus-ring inline-flex items-center gap-1 rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    <span>TalentFlow app</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={APP_LINKS.talentFlowKids}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="caption-2 focus-ring inline-flex items-center gap-1 rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    <span>TalentFlow Kids</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <span className="caption-4 text-[var(--text-tertiary)]">
                    Google Play apps coming soon
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-start gap-3">
              <h3 className="caption-3 text-[var(--text-primary)]">Legal</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="caption-2 focus-ring rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    Privacy policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="caption-2 focus-ring rounded-md text-[var(--text-secondary)] transition-colors duration-300 transition-editorial hover:text-[var(--text-primary)]"
                  >
                    Terms of use
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="h-px w-full bg-[var(--border-secondary)]" />

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <p className="caption-4 text-[var(--text-tertiary)]">
              © 2026 TalentFlow. All rights reserved.
            </p>
            <p className="caption-4 text-[var(--text-tertiary)]">
              Built for instructors, students, parents, and educators
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;
  const content = LEGAL_CONTENT[doc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-6 md:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="legal-modal-title" className="heading-5 text-[var(--text-primary)]">
              {content.title}
            </h2>
            <p className="caption-4 text-[var(--text-tertiary)]">{content.updated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] text-[var(--icon-secondary)] transition-colors duration-300 transition-editorial hover:bg-[var(--surface-primary-hover)]"
          >
            <X size={18} weight="regular" aria-hidden="true" />
          </button>
        </div>

        <div className="my-5 h-px w-full bg-[var(--border-secondary)]" />

        <div className="flex flex-col gap-4">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph} className="body-3 text-[var(--text-secondary)]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="button-sm focus-ring min-h-10 rounded-lg bg-[var(--action-primary)] px-4 py-2 text-white transition-colors duration-300 transition-editorial hover:bg-[var(--action-primary-hover)]"
          >
            Back to page
          </button>
        </div>
      </div>
    </div>
  );
}

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({ onReturnHome }: NotFoundViewProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--surface-primary)] px-4 py-16">
      <div className="flex w-full max-w-[520px] flex-col items-start gap-6 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary-subtle)] p-8">
        <BrandMark />
        <span className="font-mono-data caption-3 text-[var(--text-info)]">
          404 · Page not found
        </span>
        <h1 className="heading-3 text-[var(--text-primary)]">
          That page could not be found
        </h1>
        <p className="body-3 text-[var(--text-secondary)]">
          The link you followed is not part of the TalentFlow overview page.
          Return home to explore courses, Google Meet classes, and TalentFlow Kids.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="button-md focus-ring inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--action-primary)] px-4 py-2 text-white transition-[background-color,transform] duration-300 transition-editorial hover:bg-[var(--action-primary-hover)] active:scale-[0.98]"
        >
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          <span>Return to TalentFlow</span>
        </button>
      </div>
    </main>
  );
}
