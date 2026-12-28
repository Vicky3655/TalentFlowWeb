import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image as ImageIcon } from '@phosphor-icons/react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal-block transition-[opacity,transform] duration-700 transition-editorial ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
      }}
    >
      {children}
    </div>
  );
}

interface TaglineRevealProps {
  lines: string[];
  className?: string;
}

export function TaglineReveal({ lines, className = '' }: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealedCount, setRevealedCount] = useState(() => {
    if (prefersReducedMotion()) {
      return lines.join(' ').split(/\s+/).filter(Boolean).length;
    }
    return 0;
  });

  const flatWords = lines.flatMap((line, lineIndex) => {
    const words = line.split(/\s+/).filter(Boolean);
    return words.map((word, wordIndex) => ({
      word,
      lineIndex,
      isLastInLine: wordIndex === words.length - 1,
    }));
  });

  const totalWords = flatWords.length;

  useEffect(() => {
    if (prefersReducedMotion()) {
      setRevealedCount(totalWords);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;

      // Words begin activating when top enters 82% of viewport height
      // and finish activating when top reaches 30% of viewport height.
      const start = viewportHeight * 0.82;
      const end = viewportHeight * 0.28;
      const rawProgress = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, rawProgress));
      const nextCount = Math.round(clamped * totalWords);
      setRevealedCount((prev) => (prev === nextCount ? prev : nextCount));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [totalWords]);

  return (
    <div ref={containerRef} className={className}>
      <h2 className="heading-2 max-w-[680px] text-[var(--text-primary)]">
        {lines.map((_, lineIdx) => {
          const lineEntries = flatWords
            .map((entry, globalIndex) => ({ ...entry, globalIndex }))
            .filter((entry) => entry.lineIndex === lineIdx);

          return (
            <span key={lineIdx} className="block">
              {lineEntries.map((entry) => {
                const active = entry.globalIndex < revealedCount;
                return (
                  <span
                    key={entry.globalIndex}
                    className="tagline-word inline-block transition-opacity duration-500 transition-editorial"
                    style={{ opacity: active ? 1 : 0.28 }}
                  >
                    {entry.word}
                    {entry.isLastInLine ? '' : '\u00A0'}
                  </span>
                );
              })}
            </span>
          );
        })}
      </h2>
    </div>
  );
}

interface SafePhotoProps {
  src: string;
  alt: string;
  aspectClass: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafePhoto({
  src,
  alt,
  aspectClass,
  className = '',
  imgClassName = '',
  fallbackLabel = 'Student learning studio',
  loading = 'lazy',
}: SafePhotoProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--surface-secondary)] ${aspectClass} ${className}`}
    >
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--surface-secondary)] animate-pulse"
        />
      )}

      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[var(--text-tertiary)]">
          <ImageIcon size={28} weight="regular" aria-hidden="true" />
          <span className="caption-2 max-w-[240px]">{fallbackLabel}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 transition-editorial ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
