import { Bell, ImageOff, Sparkles } from 'lucide-react';
import { PointerEvent, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../siteConfig';
import {
  buildWhatsAppUrl,
  formatUpcomingBrandsNotifyMessage,
  getWrappedSlideIndex,
} from '../utils/enquiry';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ComingSoonSection() {
  const slides = SITE_CONFIG.comingSoon.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeIndexRef = useRef(0);
  const dragStateRef = useRef<{ active: boolean; startX: number; scrollLeft: number }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  const notifyHref = buildWhatsAppUrl(formatUpcomingBrandsNotifyMessage());

  // Track viewport visibility so gentle auto-glide runs only when visible
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sync active indicator index with user horizontal swiping
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const syncActiveOnScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        const anchorX = trackRect.left + trackRect.width * 0.35;

        let closestIdx = 0;
        let minDistance = Number.POSITIVE_INFINITY;

        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const distance = Math.abs(cardCenter - anchorX);
          if (distance < minDistance) {
            minDistance = distance;
            closestIdx = idx;
          }
        });

        activeIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      });
    };

    track.addEventListener('scroll', syncActiveOnScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', syncActiveOnScroll);
    };
  }, []);

  // Gentle auto-glide horizontally across the upright 9:16 cards when idle
  useEffect(() => {
    if (!isInView || isPaused || isDragging) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 12) return;

      const nextIdx = getWrappedSlideIndex(activeIndexRef.current, 1, slides.length);
      const nextCard = cardRefs.current[nextIdx];
      if (!nextCard) return;

      const trackRect = track.getBoundingClientRect();
      const cardRect = nextCard.getBoundingClientRect();
      const rawLeft = track.scrollLeft + (cardRect.left - trackRect.left);

      track.scrollTo({
        left: nextIdx === 0 ? 0 : Math.min(maxScroll, Math.max(0, rawLeft)),
        behavior: 'smooth',
      });
    }, 4400);

    return () => window.clearInterval(timer);
  }, [isInView, isPaused, isDragging, slides.length]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setIsPaused(true);
    if (event.pointerType !== 'mouse') return;

    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
    track.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;

    const deltaX = event.clientX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.scrollLeft - deltaX;
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    setIsPaused(false);
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);

    const track = trackRef.current;
    if (track && track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="coming-soon"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="scroll-mt-[76px] relative overflow-hidden bg-[#FFFFFF] border-b border-[#181613]/10 py-16 sm:py-20"
    >
      {/* Subtle golden-hour sunlit aura behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[760px] h-[340px] rounded-full bg-gradient-to-r from-[#F59E0B]/14 via-[#FDE047]/12 to-[#84CC16]/12 blur-[120px] animate-ev-drift"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Compact Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 sm:mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.comingSoon.kicker}</span>
              </p>

              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181613] mb-2.5"
                style={{ textWrap: 'balance' }}
              >
                {SITE_CONFIG.comingSoon.heading}
              </h2>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base font-semibold text-[#D97706]">
                <span>{SITE_CONFIG.comingSoon.brands[0]}</span>
                <span className="inline-flex items-center gap-2.5">
                  <span aria-hidden="true" className="text-[#181613]/25">·</span>
                  <span>{SITE_CONFIG.comingSoon.brands[1]}</span>
                </span>
                <span className="inline-flex items-center gap-2.5 tabular-nums text-[#4D7C0F]">
                  <span aria-hidden="true" className="text-[#181613]/25">·</span>
                  <span>{SITE_CONFIG.comingSoon.modelCountLabel}</span>
                </span>
              </div>
            </div>

            <a
              href={notifyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#181613] bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.97] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
            >
              <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.comingSoon.ctaLabel}</span>
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </Reveal>

        {/* Compact 9:16 Shorts/Reels Portrait Swipe Showcase */}
        <Reveal delayMs={60}>
          <div role="region" aria-label="Upcoming scooters swipe gallery" className="relative">
            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className={`no-scrollbar flex items-stretch gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory py-2 px-1 select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab scroll-smooth'
              }`}
            >
              {slides.map((slide, idx) => {
                const isMissing = !slide.image.trim() || Boolean(failedImages[slide.id]);

                return (
                  <div
                    key={slide.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="w-[228px] sm:w-[248px] lg:w-[264px] shrink-0 snap-start"
                  >
                    <div className="ev-animated-border rounded-2xl">
                      <div className="relative z-10 aspect-[9/16] w-full rounded-[14px] overflow-hidden bg-[#FFFFFF]">
                        {!isMissing ? (
                          <img
                            src={slide.image}
                            alt={slide.alt}
                            draggable={false}
                            loading={idx <= 2 ? 'eager' : 'lazy'}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                            }
                            className="w-full h-full object-cover object-center"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#F3EEE6] text-[#57534E] p-6">
                            <ImageOff className="w-9 h-9 text-[#D97706]" aria-hidden="true" />
                            <span className="text-xs text-[#57534E]">Upcoming scooter photo unavailable</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quiet Non-Interactive Progress Indicator Bars */}
            <div
              aria-hidden="true"
              className="mt-5 flex items-center justify-center gap-2 px-4"
            >
              {slides.map((slide, idx) => (
                <span
                  key={slide.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-7 bg-[#D97706]' : 'w-2 bg-[#181613]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
