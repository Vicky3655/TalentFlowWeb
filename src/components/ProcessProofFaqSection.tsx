import { useState } from 'react';
import {
  Books,
  BracketsCurly,
  Code,
  FileCode,
  Plus,
  TerminalWindow,
  UploadSimple,
  UsersThree,
  VideoCamera,
} from '@phosphor-icons/react';
import {
  FAQ_ITEMS,
  IMAGES,
  PLATFORM_HIGHLIGHTS,
  PROCESS_STEPS,
} from '../data/content';
import { GoogleMeetMark } from './BrandMark';
import { RevealOnScroll, SafePhoto } from './MotionPrimitives';

const STEP_ICONS = [Books, VideoCamera, UploadSimple];
const HIGHLIGHT_ICONS = {
  meet: VideoCamera,
  assignments: UploadSimple,
  continuity: UsersThree,
} as const;

export function ProcessProofFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* How It Works — Equal height 3 column architectural card grid */}
      <section
        id="how-it-works"
        aria-labelledby="how-heading"
        className="bg-[var(--surface-primary)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
              <h2
                id="how-heading"
                className="heading-3 max-w-[680px] text-[var(--text-primary)] lg:col-span-6"
              >
                How a course runs on TalentFlow
              </h2>
              <p className="title-2 text-[var(--text-secondary)] lg:col-span-6">
                Three simple habits keep instructors and students moving forward
                from the first lesson to submitted work.
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 md:grid md:grid-cols-3 md:items-stretch md:gap-4">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Books;
              return (
                <RevealOnScroll key={item.step} delayMs={idx * 60}>
                  <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary-subtle)] p-4 sm:gap-6 sm:p-6 md:p-7">
                    <div className="flex flex-col gap-3 sm:gap-5">
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-primary)] text-[var(--icon-info)] sm:h-10 sm:w-10">
                          <Icon size={18} weight="regular" aria-hidden="true" />
                        </span>
                        <span className="font-mono-data caption-4 sm:title-4 text-[var(--text-tertiary)]">
                          Step {item.step}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 items-center gap-3 md:flex md:flex-col md:items-stretch md:gap-5">
                        <div
                          className={`flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-secondary)] p-2 sm:p-3 ${item.illustrationBg}`}
                        >
                          <img
                            src={item.illustration}
                            alt={item.illustrationAlt}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5 sm:gap-2">
                          <h3 className="text-[14px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--text-primary)] sm:heading-5">
                            {item.title}
                          </h3>
                          <p className="caption-4 sm:body-3 text-[var(--text-secondary)]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="h-px w-full bg-[var(--border-primary)]" />
                      <span className="caption-5 sm:caption-4 text-[var(--text-tertiary)]">
                        {item.output}
                      </span>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Google Meet & Course Assignments Showcase */}
      <section
        aria-labelledby="workspace-heading"
        className="bg-[var(--surface-primary-subtle)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-6">
              <figure className="flex h-full flex-col rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-2">
                <div className="relative flex-1 overflow-hidden rounded-lg">
                  <SafePhoto
                    src={IMAGES.liveMeetSessionUser}
                    alt="Student wearing headphones at a sunlit desk coding and attending a live Google Meet class on a laptop"
                    aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[460px]"
                    className="h-full w-full"
                    fallbackLabel="Student joining a live Google Meet coding session"
                  />

                  {/* Google Meet badge — top left */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-xl border border-[var(--border-primary)] bg-white/95 px-2.5 py-2 shadow-sm backdrop-blur-sm sm:left-4 sm:top-4 sm:px-3"
                  >
                    <GoogleMeetMark size={20} />
                    <span className="caption-3 text-[var(--text-primary)]">
                      Google Meet
                    </span>
                  </div>

                  {/* Programming icon — top right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-primary)] bg-white/95 text-[var(--action-primary)] shadow-sm backdrop-blur-sm sm:right-4 sm:top-4 sm:h-11 sm:w-11"
                  >
                    <Code size={22} weight="regular" />
                  </div>

                  {/* Programming icon — mid left */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-[var(--border-primary)] bg-white/95 text-[var(--text-primary)] shadow-sm backdrop-blur-sm sm:flex"
                  >
                    <TerminalWindow size={22} weight="regular" />
                  </div>

                  {/* Programming icon — mid right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-[var(--border-primary)] bg-white/95 text-[#0f766e] shadow-sm backdrop-blur-sm sm:flex"
                  >
                    <FileCode size={22} weight="regular" />
                  </div>

                  {/* Programming icon — bottom left */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-primary)] bg-white/95 text-[var(--action-primary)] shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4 sm:h-11 sm:w-11"
                  >
                    <BracketsCurly size={22} weight="regular" />
                  </div>

                  {/* Google Meet live class badge — bottom right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2 rounded-xl border border-[var(--border-primary)] bg-white/95 px-2.5 py-2 shadow-sm backdrop-blur-sm sm:bottom-4 sm:right-4 sm:px-3"
                  >
                    <GoogleMeetMark size={18} />
                    <span className="caption-4 text-[var(--text-primary)]">
                      Live class
                    </span>
                  </div>
                </div>
                <figcaption className="caption-4 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-2.5 text-[var(--text-tertiary)]">
                  <span>Live Google Meet class with code and course practice</span>
                  <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                    <GoogleMeetMark size={14} />
                    <Code size={14} weight="regular" aria-hidden="true" />
                    <TerminalWindow size={14} weight="regular" aria-hidden="true" />
                    <BracketsCurly size={14} weight="regular" aria-hidden="true" />
                  </span>
                </figcaption>
              </figure>
            </RevealOnScroll>

            <RevealOnScroll
              delayMs={80}
              className="flex flex-col justify-between gap-4 lg:col-span-6"
            >
              <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-6 md:p-8">
                <span className="caption-3 text-[var(--text-info)]">
                  Built for real classes
                </span>
                <h2
                  id="workspace-heading"
                  className="heading-3 mt-2 max-w-[680px] text-[var(--text-primary)]"
                >
                  Live Google Meet sessions and direct assignment submissions
                </h2>
                <p className="body-3 mt-3 max-w-[60ch] text-[var(--text-secondary)]">
                  Instead of leaving students to figure things out alone after a
                  physical meeting, TalentFlow brings live instruction and
                  coursework together where everyone already learns.
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 sm:gap-4">
                {PLATFORM_HIGHLIGHTS.map((item) => {
                  const Icon = HIGHLIGHT_ICONS[item.id];
                  return (
                    <article
                      key={item.id}
                      className="flex items-start gap-4 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-5 sm:gap-5 sm:p-6"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-info-subtle)] text-[var(--icon-info)] sm:h-11 sm:w-11">
                        <Icon size={20} weight="regular" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-1 sm:gap-1.5">
                        <span className="caption-4 text-[var(--text-info)]">
                          {item.kicker}
                        </span>
                        <h3 className="title-3 font-semibold text-[var(--text-primary)] sm:title-1">
                          {item.title}
                        </h3>
                        <p className="body-6 text-[var(--text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-[var(--surface-primary)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-4">
              <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary-subtle)] p-6">
                <h2
                  id="faq-heading"
                  className="heading-3 text-[var(--text-primary)]"
                >
                  Common questions
                </h2>
                <p className="body-3 mt-3 text-[var(--text-secondary)]">
                  Quick answers on Google Meet classes, submitting assignments,
                  TalentFlow Kids, and our upcoming Google Play release.
                </p>
              </div>
            </RevealOnScroll>

            <div className="flex flex-col rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] px-6 lg:col-span-8">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                const isLast = index === FAQ_ITEMS.length - 1;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      id={`faq-trigger-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() =>
                        setOpenFaqIndex((prev) => (prev === index ? null : index))
                      }
                      className="focus-ring flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-300 transition-editorial hover:text-[var(--text-info)]"
                    >
                      <span className="title-2 text-[var(--text-primary)]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-primary)] text-[var(--icon-secondary)] transition-transform duration-500 transition-editorial"
                        style={{
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      >
                        <Plus size={16} weight="regular" />
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      className={`overflow-hidden transition-opacity duration-300 transition-editorial ${
                        isOpen ? 'pb-6 opacity-100' : 'hidden opacity-0'
                      }`}
                    >
                      <p className="body-3 max-w-[65ch] text-[var(--text-secondary)]">
                        {item.answer}
                      </p>
                    </div>
                    {!isLast && (
                      <div className="h-px w-full bg-[var(--border-secondary)]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
