import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { APP_LINKS, IMAGES } from '../data/content';
import { GoogleMeetMark } from './BrandMark';

const HERO_SLIDES = [
  {
    src: IMAGES.headerStudentsMobileMeet,
    alt: 'Students sitting together at a sunlit library table checking their mobile devices beside a live video class laptop',
  },
  {
    src: IMAGES.headerStudentsMobileMeetTwo,
    alt: 'University students gathered around a bright campus lounge table joining a live video class on both laptop and smartphone',
  },
  {
    src: IMAGES.headerStudentsMobileMeetThree,
    alt: 'College students collaborating outdoors on wooden courtyard benches with smartphones, a tablet, and a live video class laptop',
  },
];

const HERO_OVERVIEW_GRID = [
  {
    label: 'Live sessions',
    value: 'Google Meet API',
    note: 'Host and join classes right from your course',
  },
  {
    label: 'Coursework',
    value: 'Direct submissions',
    note: 'Turn in assignments inside enrolled courses',
  },
  {
    label: 'Young learners',
    value: 'TalentFlow Kids',
    note: 'Creative building tracks for ages 6 to 14',
  },
  {
    label: 'Availability',
    value: 'Live on web',
    note: 'Google Play Store apps in development',
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-slate-950 pb-14 pt-32 md:pb-20 md:pt-40 lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:pb-14 lg:pt-40"
    >
      {/* Rotating full-bleed photos from the same sunlit library session */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeSlide;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={isActive ? slide.alt : ''}
            aria-hidden={!isActive}
            loading="lazy"
            decoding="async"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center contrast-[1.06] saturate-[1.08] transition-opacity duration-1000 ease-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
        );
      })}
      {/* Crisp black shadow overlay keeping photo details clear and white text legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/55"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 md:px-8 lg:flex lg:flex-1 lg:flex-col lg:justify-between">
        {/* Direct white hero copy with no enclosing white card */}
        <div className="max-w-[680px] py-4 md:py-10 lg:my-auto lg:py-6">
          <div className="flex flex-col items-start gap-5">
            <h1
              id="hero-heading"
              className="heading-2 max-w-[680px] tracking-[-0.015em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
            >
              <span className="block">Keep learning together</span>
              <span className="block">Beyond the classroom wall</span>
            </h1>

            <p className="title-2 max-w-[540px] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
              TalentFlow gives instructors and students one shared space outside
              physical meetings. Host live classes on Google Meet, submit
              assignments right inside your courses, and build skills that really
              count.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-start gap-5">
            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#pathways"
                className="button-sm sm:button-md focus-ring inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--action-primary)] px-3 py-2 text-center text-white transition-[background-color,transform] duration-300 transition-editorial hover:bg-[var(--action-primary-hover)] active:scale-[0.98] sm:gap-2 sm:px-5"
              >
                <span>See how it works</span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" className="shrink-0" />
              </a>

              <a
                href={APP_LINKS.talentFlow}
                target="_blank"
                rel="noopener noreferrer"
                className="title-4 focus-ring inline-flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-white/40 bg-black/25 px-3 py-2 text-center text-white backdrop-blur-sm transition-[background-color,border-color,transform] duration-300 transition-editorial hover:border-white/70 hover:bg-white/15 active:scale-[0.98] sm:px-4"
              >
                <span>Launch TalentFlow</span>
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" className="shrink-0" />
              </a>
            </div>

            <p className="caption-2 flex flex-wrap items-center gap-2 text-white/80">
              <span>Live on the web today</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-white">
                <GoogleMeetMark size={15} />
                <span>Google Meet ready</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Play Store release coming soon</span>
            </p>
          </div>
        </div>

        {/* Full width 4 column translucent overview strip below hero text (2x2 on mobile) */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-4">
          {HERO_OVERVIEW_GRID.map((item) => (
            <div
              key={item.label}
              className="flex h-full flex-col justify-between gap-1.5 rounded-2xl border border-white/20 bg-black/35 p-4 backdrop-blur-md sm:gap-2 sm:p-5"
            >
              <span className="caption-5 sm:caption-4 text-white/75">
                {item.label}
              </span>
              <span className="font-mono-data text-[15px] font-semibold leading-[1.3] tracking-[-0.01em] text-white sm:heading-6">
                {item.value}
              </span>
              <span className="caption-4 sm:caption-2 text-white/80">
                {item.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
