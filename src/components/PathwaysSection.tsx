import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GraduationCap,
  UploadSimple,
  UsersThree,
  VideoCamera,
} from '@phosphor-icons/react';
import { BENEFITS, PATHWAY_STAGES } from '../data/content';
import { RevealOnScroll, SafePhoto, TaglineReveal } from './MotionPrimitives';

const BENEFIT_ICONS = [VideoCamera, UploadSimple, UsersThree, GraduationCap];

export function PathwaysSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [comparisonIndex, setComparisonIndex] = useState(0);
  const [mobileStageIndex, setMobileStageIndex] = useState(0);
  const [deckProgress, setDeckProgress] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const deckRunwayRef = useRef<HTMLDivElement>(null);
  const deckStickyRef = useRef<HTMLDivElement>(null);
  const stageRunwayRef = useRef<HTMLDivElement>(null);
  const stageStickyRef = useRef<HTMLDivElement>(null);
  const currentStage = PATHWAY_STAGES[activeIndex];

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const computeRunwayProgress = (
      runway: HTMLDivElement | null,
      sticky: HTMLDivElement | null,
      fallbackTop: number
    ) => {
      if (!runway || !sticky) return null;
      const rect = runway.getBoundingClientRect();
      const stickyTop = parseFloat(window.getComputedStyle(sticky).top) || fallbackTop;
      const maxScroll = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
      const traveled = stickyTop - rect.top;
      return Math.max(0, Math.min(1, traveled / maxScroll));
    };

    const updateDeckProgress = () => {
      const nextDeck = computeRunwayProgress(deckRunwayRef.current, deckStickyRef.current, 112);
      if (nextDeck !== null) {
        setDeckProgress((prev) => (Math.abs(prev - nextDeck) < 0.002 ? prev : nextDeck));
      }
      const nextStage = computeRunwayProgress(stageRunwayRef.current, stageStickyRef.current, 96);
      if (nextStage !== null) {
        setStageProgress((prev) => (Math.abs(prev - nextStage) < 0.002 ? prev : nextStage));
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDeckProgress);
    };

    updateDeckProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  const rawDeckStep = deckProgress * (BENEFITS.length - 1);
  const activeBenefitIndex = Math.min(
    BENEFITS.length - 1,
    Math.max(0, Math.round(rawDeckStep))
  );

  const rawStageStep = stageProgress * (PATHWAY_STAGES.length - 1);
  const activeStageIndex = reducedMotion
    ? activeIndex
    : Math.min(PATHWAY_STAGES.length - 1, Math.max(0, Math.round(rawStageStep)));

  const scrollToBenefitCard = (targetIndex: number) => {
    const runway = deckRunwayRef.current;
    const sticky = deckStickyRef.current;
    if (!runway || !sticky) return;
    const clamped = Math.max(0, Math.min(BENEFITS.length - 1, targetIndex));
    const stickyTop = parseFloat(window.getComputedStyle(sticky).top) || 112;
    const maxScroll = Math.max(0, runway.offsetHeight - sticky.offsetHeight);
    const runwayDocTop = window.scrollY + runway.getBoundingClientRect().top;
    const targetY =
      runwayDocTop - stickyTop + (clamped / (BENEFITS.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const scrollToStageCard = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(PATHWAY_STAGES.length - 1, targetIndex));
    if (reducedMotion) {
      setActiveIndex(clamped);
      return;
    }
    const runway = stageRunwayRef.current;
    const sticky = stageStickyRef.current;
    if (!runway || !sticky) {
      setActiveIndex(clamped);
      return;
    }
    const stickyTop = parseFloat(window.getComputedStyle(sticky).top) || 96;
    const maxScroll = Math.max(0, runway.offsetHeight - sticky.offsetHeight);
    const runwayDocTop = window.scrollY + runway.getBoundingClientRect().top;
    const targetY =
      runwayDocTop - stickyTop + (clamped / (PATHWAY_STAGES.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToStageCard((index + 1) % PATHWAY_STAGES.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToStageCard((index - 1 + PATHWAY_STAGES.length) % PATHWAY_STAGES.length);
    }
  };

  return (
    <>
      {/* Problem to Solution 3 column architectural grid */}
      <section
        aria-labelledby="problem-solution-heading"
        className="bg-[var(--surface-primary-subtle)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
            <RevealOnScroll className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-5 md:p-8 lg:col-span-4">
              <div className="flex flex-col gap-3">
                <span className="caption-3 text-[var(--text-tertiary)]">
                  Why TalentFlow
                </span>
                <h2
                  id="problem-solution-heading"
                  className="heading-4 text-[var(--text-primary)]"
                >
                  Great teaching deserves more than one classroom hour
                </h2>
              </div>
              <p className="body-6 text-[var(--text-secondary)]">
                Give every class a reliable digital home so momentum lasts long
                after the physical meeting wraps up.
              </p>
            </RevealOnScroll>

            {/* Mobile & tablet carousel with arrow navigation */}
            <RevealOnScroll delayMs={60} className="lg:hidden">
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-2xl">
                  <div
                    className="flex items-stretch transition-transform duration-500 transition-editorial"
                    style={{
                      transform: `translateX(-${comparisonIndex * 100}%)`,
                    }}
                  >
                    <article
                      aria-hidden={comparisonIndex !== 0}
                      className="flex w-full shrink-0 flex-col justify-between gap-6 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-5 sm:p-6"
                    >
                      <div className="flex flex-col gap-3">
                        <span className="font-mono-data caption-4 text-[var(--text-tertiary)]">
                          01 · Scattered tools
                        </span>
                        <h3 className="heading-5 text-[var(--text-primary)]">
                          Lost meeting links and buried coursework
                        </h3>
                        <p className="body-3 text-[var(--text-secondary)]">
                          When classes rely on random chat threads and email chains,
                          students miss live sessions, lose assignment briefs, and
                          fall behind between campus meetings.
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="h-px w-full bg-[var(--border-secondary)]" />
                        <span className="caption-4 text-[var(--text-tertiary)]">
                          Disconnected after class wraps up
                        </span>
                      </div>
                    </article>

                    <article
                      aria-hidden={comparisonIndex !== 1}
                      className="flex w-full shrink-0 flex-col justify-between gap-6 rounded-2xl border border-[var(--border-action-primary)] bg-[var(--surface-info-subtle)] p-5 sm:p-6"
                    >
                      <div className="flex flex-col gap-3">
                        <span className="font-mono-data caption-4 text-[var(--text-info)]">
                          02 · Inside TalentFlow
                        </span>
                        <h3 className="heading-5 text-[var(--text-primary)]">
                          Live meetings, courses, and assignments together
                        </h3>
                        <p className="body-3 text-[var(--text-secondary)]">
                          Instructors host Google Meet classes straight from TalentFlow
                          while enrolled students follow lessons and submit their
                          assignments in the exact same course space.
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="h-px w-full bg-[var(--border-action-primary)] opacity-30" />
                        <span className="caption-4 text-[var(--text-info)]">
                          One connected home outside school
                        </span>
                      </div>
                    </article>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-primary)] bg-[var(--surface-primary)] px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-data caption-4 text-[var(--text-secondary)]">
                      0{comparisonIndex + 1} / 02
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span
                        className={`h-1.5 rounded-full transition-all duration-300 transition-editorial ${
                          comparisonIndex === 0
                            ? 'w-5 bg-[var(--action-primary)]'
                            : 'w-1.5 bg-[var(--border-primary-strong)]'
                        }`}
                      />
                      <span
                        className={`h-1.5 rounded-full transition-all duration-300 transition-editorial ${
                          comparisonIndex === 1
                            ? 'w-5 bg-[var(--action-primary)]'
                            : 'w-1.5 bg-[var(--border-primary-strong)]'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setComparisonIndex(0)}
                      disabled={comparisonIndex === 0}
                      aria-label="View scattered tools card"
                      className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-primary)] text-[var(--text-primary)] transition-[background-color,opacity,transform] duration-300 transition-editorial hover:bg-[var(--surface-primary-hover)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowLeft size={18} weight="regular" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setComparisonIndex(1)}
                      disabled={comparisonIndex === 1}
                      aria-label="View inside TalentFlow card"
                      className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--action-primary)] text-white transition-[background-color,opacity,transform] duration-300 transition-editorial hover:bg-[var(--action-primary-hover)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowRight size={18} weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            {/* Desktop aligned 2 sibling cards */}
            <RevealOnScroll delayMs={60} className="hidden lg:col-span-4 lg:block">
              <article className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-8">
                <div className="flex flex-col gap-3">
                  <span className="font-mono-data caption-4 text-[var(--text-tertiary)]">
                    01 · Scattered tools
                  </span>
                  <h3 className="heading-5 text-[var(--text-primary)]">
                    Lost meeting links and buried coursework
                  </h3>
                  <p className="body-3 text-[var(--text-secondary)]">
                    When classes rely on random chat threads and email chains,
                    students miss live sessions, lose assignment briefs, and
                    fall behind between campus meetings.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-px w-full bg-[var(--border-secondary)]" />
                  <span className="caption-4 text-[var(--text-tertiary)]">
                    Disconnected after class wraps up
                  </span>
                </div>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delayMs={120} className="hidden lg:col-span-4 lg:block">
              <article className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--border-action-primary)] bg-[var(--surface-info-subtle)] p-8">
                <div className="flex flex-col gap-3">
                  <span className="font-mono-data caption-4 text-[var(--text-info)]">
                    02 · Inside TalentFlow
                  </span>
                  <h3 className="heading-5 text-[var(--text-primary)]">
                    Live meetings, courses, and assignments together
                  </h3>
                  <p className="body-3 text-[var(--text-secondary)]">
                    Instructors host Google Meet classes straight from TalentFlow
                    while enrolled students follow lessons and submit their
                    assignments in the exact same course space.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-px w-full bg-[var(--border-action-primary)] opacity-30" />
                  <span className="caption-4 text-[var(--text-info)]">
                    One connected home outside school
                  </span>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Mandatory Word by Word Tagline Reveal Moment */}
      <section
        aria-label="Core promise"
        className="bg-[var(--surface-primary)] py-20 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <TaglineReveal
                lines={[
                  'Learning should not stop',
                  'when the physical room closes',
                ]}
              />
            </div>
            <p className="body-3 text-[var(--text-secondary)] lg:col-span-4">
              TalentFlow keeps instructors and students working together beyond
              school hours so every lesson turns into practical, lasting skill.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits (Crisp 4 column grid) + Interactive Pathway Explorer */}
      <section
        id="pathways"
        aria-labelledby="pathways-heading"
        className="bg-[var(--surface-primary-subtle)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
              <h2
                id="pathways-heading"
                className="heading-3 max-w-[680px] text-[var(--text-primary)] lg:col-span-7"
              >
                Everything a modern class needs outside school
              </h2>
              <p className="title-2 text-[var(--text-secondary)] lg:col-span-5">
                Designed around real instructor guidance, live Google Meet
                conversations, and hands on assignment practice.
              </p>
            </div>
          </RevealOnScroll>

          {/* Mobile scroll-driven stacked flip-card deck */}
          {reducedMotion ? (
            <div className="mt-8 flex flex-col gap-3 sm:hidden">
              {BENEFITS.map((benefit, idx) => {
                const Icon = BENEFIT_ICONS[idx] ?? VideoCamera;
                return (
                  <article
                    key={benefit.id}
                    className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-info-subtle)] text-[var(--icon-info)]">
                        <Icon size={20} weight="regular" aria-hidden="true" />
                      </span>
                      <span className="font-mono-data caption-3 text-[var(--text-tertiary)]">
                        0{idx + 1} / 0{BENEFITS.length}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="heading-5 text-[var(--text-primary)]">
                        {benefit.title}
                      </h3>
                      <p className="body-3 text-[var(--text-secondary)]">
                        {benefit.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div
              ref={deckRunwayRef}
              className="relative mt-8 h-[235vh] sm:hidden"
            >
              <div ref={deckStickyRef} className="sticky top-28 flex flex-col gap-3">
                <div
                  className="relative grid pb-9"
                  style={{ perspective: '1200px' }}
                >
                  {BENEFITS.map((benefit, idx) => {
                    const Icon = BENEFIT_ICONS[idx] ?? VideoCamera;
                    const total = BENEFITS.length;
                    const diff = idx - rawDeckStep;
                    const isFront = idx === activeBenefitIndex;
                    const isFlippedOut = diff < 0;

                    let transform: string;
                    let opacity: number;
                    let zIndex: number;

                    if (isFlippedOut) {
                      const t = Math.min(1, -diff);
                      transform = `translateX(${-t * 28}px) translateY(${-t * 16}px) scale(${1 - t * 0.08}) rotateY(${-t * 98}deg)`;
                      opacity = Math.max(0, 1 - t * 1.35);
                      zIndex = 50 - idx;
                    } else {
                      const depth = diff;
                      transform = `translateY(${depth * 11}px) scale(${1 - depth * 0.045}) rotateY(0deg)`;
                      opacity = Math.max(0.35, 1 - depth * 0.16);
                      zIndex = 40 - idx;
                    }

                    return (
                      <article
                        key={benefit.id}
                        aria-hidden={!isFront}
                        onClick={() => {
                          if (isFront && idx < total - 1) {
                            scrollToBenefitCard(idx + 1);
                          }
                        }}
                        className={`flip-deck-card col-start-1 row-start-1 flex h-full w-full flex-col gap-5 rounded-2xl border p-5 will-change-transform ${
                          isFront
                            ? 'cursor-pointer border-[var(--border-action-primary)] bg-[var(--surface-primary)] shadow-sm'
                            : 'pointer-events-none border-[var(--border-primary)] bg-[var(--surface-primary)]'
                        }`}
                        style={{
                          zIndex,
                          opacity,
                          transform,
                          transformOrigin: 'left center',
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-info-subtle)] text-[var(--icon-info)]">
                            <Icon size={20} weight="regular" aria-hidden="true" />
                          </span>
                          <span className="font-mono-data caption-3 text-[var(--text-tertiary)]">
                            0{idx + 1} / 0{total}
                          </span>
                        </div>
                        <div className="flex flex-col gap-2">
                          <h3 className="heading-5 text-[var(--text-primary)]">
                            {benefit.title}
                          </h3>
                          <p className="body-3 text-[var(--text-secondary)]">
                            {benefit.detail}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Tablet & Desktop 4 column structured card grid */}
          <div className="mt-10 hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-4">
            {BENEFITS.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[idx] ?? VideoCamera;
              return (
                <RevealOnScroll key={benefit.id} delayMs={idx * 60}>
                  <article className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-primary-subtle)] text-[var(--icon-info)]">
                        <Icon size={20} weight="regular" aria-hidden="true" />
                      </span>
                      <span className="font-mono-data caption-4 text-[var(--text-tertiary)]">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="title-1 text-[var(--text-primary)]">
                        {benefit.title}
                      </h3>
                      <p className="body-6 text-[var(--text-secondary)]">
                        {benefit.detail}
                      </p>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Mobile-only arrow-navigated carousel for Walk through the TalentFlow experience */}
          <div className="mt-8 rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-4 md:hidden">
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="heading-5 text-[var(--text-primary)]">
                  Walk through the TalentFlow experience
                </h3>
                <p className="caption-2 mt-1 text-[var(--text-tertiary)]">
                  See how classes stay connected from enrollment to real skills
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Course stages"
                className="grid w-full grid-cols-3 gap-1 rounded-xl border border-[var(--border-primary)] bg-[var(--surface-secondary)] p-1"
              >
                {PATHWAY_STAGES.map((stage, index) => {
                  const selected = index === mobileStageIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      id={`mobile-stage-tab-${stage.id}`}
                      aria-selected={selected}
                      aria-controls={`mobile-stage-panel-${stage.id}`}
                      onClick={() => setMobileStageIndex(index)}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowRight') {
                          event.preventDefault();
                          setMobileStageIndex((index + 1) % PATHWAY_STAGES.length);
                        } else if (event.key === 'ArrowLeft') {
                          event.preventDefault();
                          setMobileStageIndex(
                            (index - 1 + PATHWAY_STAGES.length) % PATHWAY_STAGES.length
                          );
                        }
                      }}
                      className={`caption-4 focus-ring flex min-h-10 shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-2 text-center transition-[background-color,color,transform] duration-300 transition-editorial active:scale-[0.98] ${
                        selected
                          ? 'bg-[var(--surface-primary)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="font-mono-data text-[var(--text-tertiary)]">
                        {stage.index}
                      </span>
                      <span className="leading-[1.2]">{stage.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-4 h-px w-full bg-[var(--border-secondary)]" />

            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex items-stretch transition-transform duration-500 transition-editorial"
                style={{
                  transform: `translateX(-${mobileStageIndex * 100}%)`,
                }}
              >
                {PATHWAY_STAGES.map((stage, idx) => (
                  <div
                    key={stage.id}
                    role="tabpanel"
                    id={`mobile-stage-panel-${stage.id}`}
                    aria-labelledby={`mobile-stage-tab-${stage.id}`}
                    aria-hidden={mobileStageIndex !== idx}
                    className="flex w-full shrink-0 flex-col justify-between gap-4 rounded-2xl border border-[var(--border-secondary)] bg-[var(--surface-primary)] p-3.5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-2.5">
                          <span className="caption-5 block text-[var(--text-tertiary)]">
                            Key capability
                          </span>
                          <span className="font-mono-data caption-4 mt-0.5 block text-[var(--text-primary)]">
                            {stage.pace}
                          </span>
                        </div>
                        <div className="rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-2.5">
                          <span className="caption-5 block text-[var(--text-tertiary)]">
                            What you gain
                          </span>
                          <span className="caption-4 mt-0.5 block text-[var(--text-primary)]">
                            {stage.outcome}
                          </span>
                        </div>
                      </div>

                      <h4 className="heading-5 text-[var(--text-primary)]">
                        {stage.title}
                      </h4>

                      <p className="body-6 text-[var(--text-secondary)]">
                        {stage.summary}
                      </p>

                      <ul className="mt-0.5 grid grid-cols-2 gap-2">
                        {stage.milestones.map((milestone, mIdx) => (
                          <li
                            key={milestone}
                            className={`caption-4 flex items-start gap-2 rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] px-2.5 py-2 text-[var(--text-primary)] ${
                              mIdx === stage.milestones.length - 1
                                ? 'col-span-2'
                                : 'col-span-1'
                            }`}
                          >
                            <Check
                              size={15}
                              weight="regular"
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--icon-info)]"
                            />
                            <span>{milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <figure className="flex flex-col justify-between rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-1.5">
                      <SafePhoto
                        src={stage.image}
                        alt={stage.imageAlt}
                        aspectClass="aspect-[16/9]"
                        className="rounded-lg"
                        fallbackLabel={stage.title}
                      />
                      <figcaption className="caption-5 px-1.5 pb-0.5 pt-1.5 text-[var(--text-tertiary)]">
                        {stage.imageCaption}
                      </figcaption>
                    </figure>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-[var(--border-primary)] bg-[var(--surface-primary)] px-4 py-2.5">
              <div className="flex items-center gap-3">
                <span className="font-mono-data caption-4 text-[var(--text-secondary)]">
                  0{mobileStageIndex + 1} / 0{PATHWAY_STAGES.length}
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {PATHWAY_STAGES.map((stage, dotIdx) => (
                    <span
                      key={stage.id}
                      className={`h-1.5 rounded-full transition-all duration-300 transition-editorial ${
                        mobileStageIndex === dotIdx
                          ? 'w-5 bg-[var(--action-primary)]'
                          : 'w-1.5 bg-[var(--border-primary-strong)]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileStageIndex((prev) => Math.max(0, prev - 1))
                  }
                  disabled={mobileStageIndex === 0}
                  aria-label="Previous experience stage"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--surface-primary)] text-[var(--text-primary)] transition-[background-color,opacity,transform] duration-300 transition-editorial hover:bg-[var(--surface-primary-hover)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft size={18} weight="regular" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMobileStageIndex((prev) =>
                      Math.min(PATHWAY_STAGES.length - 1, prev + 1)
                    )
                  }
                  disabled={mobileStageIndex === PATHWAY_STAGES.length - 1}
                  aria-label="Next experience stage"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--action-primary)] text-white transition-[background-color,opacity,transform] duration-300 transition-editorial hover:bg-[var(--action-primary-hover)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight size={18} weight="regular" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Stage Explorer with scroll-driven flip transition (tablet & desktop) */}
          {reducedMotion ? (
            <div className="mt-8 hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-4 md:block md:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="heading-5 text-[var(--text-primary)]">
                    Walk through the TalentFlow experience
                  </h3>
                  <p className="caption-2 mt-1 text-[var(--text-tertiary)]">
                    See how classes stay connected from enrollment to real skills
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Course stages"
                  className="grid w-full grid-cols-3 gap-1 rounded-xl border border-[var(--border-primary)] bg-[var(--surface-secondary)] p-1 sm:flex sm:w-auto sm:flex-wrap"
                >
                  {PATHWAY_STAGES.map((stage, index) => {
                    const selected = index === activeStageIndex;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        id={`stage-tab-${stage.id}`}
                        aria-selected={selected}
                        aria-controls={`stage-panel-${stage.id}`}
                        onClick={() => scrollToStageCard(index)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className={`caption-4 sm:button-sm focus-ring flex min-h-10 shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-2 text-center transition-[background-color,color,transform] duration-300 transition-editorial active:scale-[0.98] sm:flex-row sm:whitespace-nowrap sm:px-3 ${
                          selected
                            ? 'bg-[var(--surface-primary)] text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="font-mono-data text-[var(--text-tertiary)] sm:mr-1.5">
                          {stage.index}
                        </span>
                        <span className="leading-[1.2]">{stage.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="my-5 h-px w-full bg-[var(--border-secondary)] md:my-6" />

              <div
                role="tabpanel"
                id={`stage-panel-${currentStage.id}`}
                aria-labelledby={`stage-tab-${currentStage.id}`}
                className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6"
              >
                <div className="flex flex-col justify-center gap-4 lg:col-span-6">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-3">
                      <span className="caption-5 block text-[var(--text-tertiary)]">
                        Key capability
                      </span>
                      <span className="font-mono-data body-4 mt-1 block text-[var(--text-primary)]">
                        {currentStage.pace}
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-3">
                      <span className="caption-5 block text-[var(--text-tertiary)]">
                        What you gain
                      </span>
                      <span className="body-4 mt-1 block text-[var(--text-primary)]">
                        {currentStage.outcome}
                      </span>
                    </div>
                  </div>

                  <h4 className="heading-4 text-[var(--text-primary)]">
                    {currentStage.title}
                  </h4>

                  <p className="body-3 text-[var(--text-secondary)]">
                    {currentStage.summary}
                  </p>

                  <ul className="mt-1 grid grid-cols-2 gap-2.5 sm:flex sm:flex-col sm:gap-3">
                    {currentStage.milestones.map((milestone, mIdx) => (
                      <li
                        key={milestone}
                        className={`caption-4 sm:body-5 flex items-start gap-2 rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] px-3 py-3 text-[var(--text-primary)] sm:gap-3 sm:px-4 ${
                          mIdx === currentStage.milestones.length - 1
                            ? 'col-span-2 sm:col-span-1'
                            : 'col-span-1'
                        }`}
                      >
                        <Check
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[var(--icon-info)]"
                        />
                        <span>{milestone}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Inner media frame obeying nested radius math (container 16, pad 8 => inner 8) */}
                <figure className="flex flex-col justify-between rounded-2xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-2 lg:col-span-6">
                  <SafePhoto
                    src={currentStage.image}
                    alt={currentStage.imageAlt}
                    aspectClass="aspect-[16/9] sm:aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[340px]"
                    className="flex-1 rounded-lg"
                    fallbackLabel={currentStage.title}
                  />
                  <figcaption className="caption-4 px-2 pb-1 pt-2 text-[var(--text-tertiary)]">
                    {currentStage.imageCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          ) : (
            <div ref={stageRunwayRef} className="relative mt-8 hidden h-[230vh] md:block">
              <div ref={stageStickyRef} className="sticky top-24">
                <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--surface-primary)] p-4 md:p-6">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
                    <div>
                      <h3 className="heading-6 sm:heading-5 text-[var(--text-primary)]">
                        Walk through the TalentFlow experience
                      </h3>
                      <p className="caption-4 sm:caption-2 mt-0.5 text-[var(--text-tertiary)] sm:mt-1">
                        See how classes stay connected from enrollment to real skills
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Course stages"
                      className="grid w-full grid-cols-3 gap-1 rounded-xl border border-[var(--border-primary)] bg-[var(--surface-secondary)] p-1 sm:flex sm:w-auto sm:flex-wrap"
                    >
                      {PATHWAY_STAGES.map((stage, index) => {
                        const selected = index === activeStageIndex;
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            role="tab"
                            id={`stage-tab-${stage.id}`}
                            aria-selected={selected}
                            aria-controls={`stage-panel-${stage.id}`}
                            onClick={() => scrollToStageCard(index)}
                            onKeyDown={(event) => handleTabKeyDown(event, index)}
                            className={`caption-4 sm:button-sm focus-ring flex min-h-9 shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-1.5 text-center transition-[background-color,color,transform] duration-300 transition-editorial active:scale-[0.98] sm:min-h-10 sm:flex-row sm:whitespace-nowrap sm:px-3 sm:py-2 ${
                              selected
                                ? 'bg-[var(--surface-primary)] text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <span className="font-mono-data text-[var(--text-tertiary)] sm:mr-1.5">
                              {stage.index}
                            </span>
                            <span className="leading-[1.2]">{stage.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="my-4 h-px w-full bg-[var(--border-secondary)] md:my-6" />

                  <div
                    className="relative grid pb-5 md:pb-6"
                    style={{ perspective: '1400px' }}
                  >
                    {PATHWAY_STAGES.map((stage, idx) => {
                      const diff = idx - rawStageStep;
                      const isFront = idx === activeStageIndex;
                      const isFlippedOut = diff < 0;

                      let transform: string;
                      let opacity: number;
                      let zIndex: number;

                      if (isFlippedOut) {
                        const t = Math.min(1, -diff);
                        transform = `translateX(${-t * 36}px) translateY(${-t * 14}px) scale(${1 - t * 0.06}) rotateY(${-t * 88}deg)`;
                        opacity = Math.max(0, 1 - t * 1.4);
                        zIndex = 30 - idx;
                      } else {
                        const depth = diff;
                        transform = `translateY(${depth * 10}px) scale(${1 - depth * 0.032}) rotateY(0deg)`;
                        opacity = Math.max(0.35, 1 - depth * 0.14);
                        zIndex = 20 - idx;
                      }

                      return (
                        <div
                          key={stage.id}
                          role="tabpanel"
                          id={`stage-panel-${stage.id}`}
                          aria-labelledby={`stage-tab-${stage.id}`}
                          aria-hidden={!isFront}
                          onClick={() => {
                            if (isFront && idx < PATHWAY_STAGES.length - 1) {
                              scrollToStageCard(idx + 1);
                            }
                          }}
                          className={`flip-deck-card col-start-1 row-start-1 grid grid-cols-1 items-stretch gap-4 rounded-2xl border bg-[var(--surface-primary)] p-3 sm:p-4 lg:grid-cols-12 lg:gap-6 lg:p-5 will-change-transform ${
                            isFront
                              ? 'cursor-pointer border-[var(--border-primary)] shadow-sm'
                              : 'pointer-events-none border-[var(--border-secondary)]'
                          }`}
                          style={{
                            zIndex,
                            opacity,
                            transform,
                            transformOrigin: 'left center',
                            backfaceVisibility: 'hidden',
                          }}
                        >
                          <div className="flex flex-col justify-center gap-3 md:gap-4 lg:col-span-6">
                            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                              <div className="rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-2.5 sm:p-3">
                                <span className="caption-5 block text-[var(--text-tertiary)]">
                                  Key capability
                                </span>
                                <span className="font-mono-data caption-4 sm:body-4 mt-0.5 block text-[var(--text-primary)] sm:mt-1">
                                  {stage.pace}
                                </span>
                              </div>
                              <div className="rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-2.5 sm:p-3">
                                <span className="caption-5 block text-[var(--text-tertiary)]">
                                  What you gain
                                </span>
                                <span className="caption-4 sm:body-4 mt-0.5 block text-[var(--text-primary)] sm:mt-1">
                                  {stage.outcome}
                                </span>
                              </div>
                            </div>

                            <h4 className="heading-5 sm:heading-4 text-[var(--text-primary)]">
                              {stage.title}
                            </h4>

                            <p className="body-6 sm:body-3 text-[var(--text-secondary)]">
                              {stage.summary}
                            </p>

                            <ul className="mt-0.5 grid grid-cols-2 gap-2 sm:flex sm:flex-col sm:gap-2.5">
                              {stage.milestones.map((milestone, mIdx) => (
                                <li
                                  key={milestone}
                                  className={`caption-4 sm:body-5 flex items-start gap-2 rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] px-2.5 py-2 text-[var(--text-primary)] sm:gap-3 sm:px-4 sm:py-3 ${
                                    mIdx === stage.milestones.length - 1
                                      ? 'col-span-2 sm:col-span-1'
                                      : 'col-span-1'
                                  }`}
                                >
                                  <Check
                                    size={15}
                                    weight="regular"
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0 text-[var(--icon-info)]"
                                  />
                                  <span>{milestone}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Inner media frame obeying nested radius math */}
                          <figure className="flex flex-col justify-between rounded-xl border border-[var(--border-secondary)] bg-[var(--surface-primary-subtle)] p-1.5 sm:rounded-2xl sm:p-2 lg:col-span-6">
                            <SafePhoto
                              src={stage.image}
                              alt={stage.imageAlt}
                              aspectClass="aspect-[16/9] sm:aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[340px]"
                              className="flex-1 rounded-lg"
                              fallbackLabel={stage.title}
                            />
                            <figcaption className="caption-5 sm:caption-4 px-1.5 pb-0.5 pt-1.5 text-[var(--text-tertiary)] sm:px-2 sm:pb-1 sm:pt-2">
                              {stage.imageCaption}
                            </figcaption>
                          </figure>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
