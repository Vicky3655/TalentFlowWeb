import { useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, BookOpen } from '@phosphor-icons/react';
import { APP_LINKS, IMAGES, KIDS_AGE_TRACKS } from '../data/content';
import { RevealOnScroll, SafePhoto } from './MotionPrimitives';

export function KidsSpotlightSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentTrack = KIDS_AGE_TRACKS[selectedIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSelectedIndex((index + 1) % KIDS_AGE_TRACKS.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSelectedIndex((index - 1 + KIDS_AGE_TRACKS.length) % KIDS_AGE_TRACKS.length);
    }
  };

  return (
    <section
      id="kids"
      aria-labelledby="kids-heading"
      className="bg-[var(--surface-accent-subtle)] py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-3 lg:col-span-8">
              <span className="caption-3 text-[var(--text-accent)]">
                TalentFlow Kids · Ages 6 to 14
              </span>
              <h2
                id="kids-heading"
                className="heading-3 max-w-[680px] text-[var(--text-primary)]"
              >
                Give younger learners a head start they will enjoy
              </h2>
              <p className="title-2 max-w-[680px] text-[var(--text-secondary)]">
                TalentFlow Kids turns curiosity into playful projects and early
                confidence, with plain guidance notes so parents and teachers
                stay right beside every milestone.
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <a
                href={APP_LINKS.talentFlowKids}
                target="_blank"
                rel="noopener noreferrer"
                className="button-sm focus-ring inline-flex min-h-11 w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border-accent)] bg-[var(--surface-primary)] px-4 py-2 text-[var(--text-primary)] transition-[background-color,transform] duration-300 transition-editorial hover:bg-[var(--surface-accent-tint)] active:scale-[0.98]"
              >
                <span>Launch TalentFlow Kids</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </RevealOnScroll>

        {/* Two candid photography showcase frames (2 column grid on mobile, 7/5 split on desktop) */}
        <div className="mt-8 grid grid-cols-2 items-stretch gap-3 sm:mt-10 lg:grid-cols-12 lg:gap-4">
          <RevealOnScroll className="col-span-1 lg:col-span-7">
            <figure className="flex h-full flex-col rounded-2xl border border-[var(--border-accent)] bg-[var(--surface-primary)] p-1.5 sm:p-2">
              <SafePhoto
                src={IMAGES.kidsCreativeStem}
                alt="Smiling diverse children ages 8 to 12 assembling a wooden robotics kit beside a friendly teacher in natural window light"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[340px]"
                className="flex-1 rounded-lg"
                fallbackLabel="Kids creative STEM workshop"
              />
              <figcaption className="caption-5 sm:caption-4 px-1.5 pb-1 pt-2 text-[var(--text-tertiary)] sm:px-2">
                Team engineering studio
              </figcaption>
            </figure>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80} className="col-span-1 lg:col-span-5">
            <figure className="flex h-full flex-col rounded-2xl border border-[var(--border-accent)] bg-[var(--surface-primary)] p-1.5 sm:p-2">
              <SafePhoto
                src={IMAGES.kidsReadingStudio}
                alt="Two elementary students collaborating with colored pencils, paper storyboards, and a tablet at a bright wooden table"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[340px]"
                className="flex-1 rounded-lg"
                fallbackLabel="Young students storytelling and sketching"
              />
              <figcaption className="caption-5 sm:caption-4 px-1.5 pb-1 pt-2 text-[var(--text-tertiary)] sm:px-2">
                Storyboarding and sketching
              </figcaption>
            </figure>
          </RevealOnScroll>
        </div>

        {/* Interactive Age Track Grid Panel */}
        <RevealOnScroll delayMs={120} className="mt-4">
          <div className="rounded-2xl border border-[var(--border-accent)] bg-[var(--surface-primary)] p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-1">
                <h3 className="heading-5 text-[var(--text-primary)]">
                  Preview age tracks
                </h3>
                <p className="caption-2 text-[var(--text-tertiary)]">
                  Choose an age group to see focus areas and session rhythm
                </p>
              </div>

              <div
                role="tablist"
                aria-label="TalentFlow Kids age tracks"
                className="grid w-full grid-cols-3 gap-1 rounded-xl border border-[var(--border-accent)] bg-[var(--surface-accent-subtle)] p-1 sm:flex sm:w-auto sm:flex-wrap"
              >
                {KIDS_AGE_TRACKS.map((track, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      id={`kids-tab-${track.id}`}
                      aria-selected={isSelected}
                      aria-controls={`kids-panel-${track.id}`}
                      onClick={() => setSelectedIndex(index)}
                      onKeyDown={(event) => handleKeyDown(event, index)}
                      className={`caption-4 sm:button-sm focus-ring min-h-10 shrink-0 rounded-lg px-2 py-2 text-center transition-[background-color,color,transform] duration-300 transition-editorial active:scale-[0.98] sm:whitespace-nowrap sm:px-3 ${
                        isSelected
                          ? 'bg-[var(--surface-primary)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{track.ageRange}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-6 h-px w-full bg-[var(--border-accent)]" />

            {/* Selected age track overview */}
            <div
              role="tabpanel"
              id={`kids-panel-${currentTrack.id}`}
              aria-labelledby={`kids-tab-${currentTrack.id}`}
            >
              <article className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-accent)] bg-[var(--surface-accent-subtle)] p-5 md:flex-row md:items-center md:gap-8 md:p-6">
                <div className="flex flex-col gap-2.5 md:max-w-[60ch]">
                  <div className="caption-4 flex flex-wrap items-center gap-2 text-[var(--text-accent)]">
                    <span>{currentTrack.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-data">{currentTrack.rhythm}</span>
                  </div>
                  <h4 className="heading-6 text-[var(--text-primary)]">
                    {currentTrack.title}
                  </h4>
                  <p className="body-6 text-[var(--text-secondary)]">
                    {currentTrack.summary}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-[var(--border-accent)] bg-[var(--surface-primary)] p-4 md:max-w-[360px]">
                  <BookOpen
                    size={18}
                    weight="regular"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--icon-accent)]"
                  />
                  <p className="caption-4 text-[var(--text-secondary)]">
                    {currentTrack.parentNote}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
