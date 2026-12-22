import { ImageOff } from 'lucide-react';
import { PointerEvent, useEffect, useRef, useState } from 'react';
import { ScooterProduct, SITE_CONFIG } from '../siteConfig';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductsSectionProps {
  onEnquireScooter: (scooter?: ScooterProduct | null) => void;
}

export function ProductsSection({ onEnquireScooter }: ProductsSectionProps) {
  const scooters = SITE_CONFIG.scooters;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dragStateRef = useRef<{ active: boolean; startX: number; scrollLeft: number }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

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

        setActiveIndex(closestIdx);
      });
    };

    track.addEventListener('scroll', syncActiveOnScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', syncActiveOnScroll);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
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
      id="scooters"
      className="scroll-mt-[76px] relative overflow-hidden bg-[#FAF7F2] border-b border-[#181613]/10 py-16 sm:py-20"
    >
      {/* Subtle sunlit golden-hour & EV green ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-gradient-to-r from-[#F59E0B]/14 via-[#FDE047]/12 to-[#84CC16]/12 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Header with Single Top Enquire Now Action */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] mb-2">
                Electric Scooters
              </p>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181613]"
                  style={{ textWrap: 'balance' }}
                >
                  Our Scooters
                </h2>
                <span className="font-display text-lg sm:text-xl font-semibold text-[#D97706] tabular-nums">
                  {SITE_CONFIG.startingPriceText}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#57534E] mt-2.5 leading-relaxed">
                Available with{' '}
                <span className="text-[#D97706] font-semibold">Lithium-ion</span> &amp;{' '}
                <span className="text-[#4D7C0F] font-semibold">Lead-acid</span> battery options across all scooters.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onEnquireScooter(null)}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#181613] bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.97] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Enquire Now</span>
            </button>
          </div>
        </Reveal>

        {/* Compact 9:16 Shorts/Reels Portrait Swipe Gallery */}
        <Reveal delayMs={60}>
          <div role="region" aria-label="Our electric scooters gallery" className="relative">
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
              {scooters.map((scooter, idx) => {
                const isMissing = !scooter.image.trim() || Boolean(failedImages[scooter.id]);

                return (
                  <div
                    key={scooter.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="w-[228px] sm:w-[248px] lg:w-[264px] shrink-0 snap-start"
                  >
                    <div className="ev-animated-border rounded-2xl">
                      <div className="relative z-10 aspect-[9/16] w-full rounded-[14px] overflow-hidden bg-[#F3EEE6]">
                        {!isMissing ? (
                          <img
                            src={scooter.image}
                            alt={scooter.alt}
                            draggable={false}
                            loading={idx <= 1 ? 'eager' : 'lazy'}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [scooter.id]: true }))
                            }
                            className="w-full h-full object-cover object-center"
                          />
                        ) : (
                          <div
                            data-testid={`placeholder-${scooter.id}`}
                            className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#F3EEE6] text-[#57534E] p-6"
                          >
                            <ImageOff className="w-9 h-9 text-[#D97706]" aria-hidden="true" />
                            <span className="text-xs text-[#57534E]">Scooter photo unavailable</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quiet Mobile Swipe Indicator Bars */}
            <div
              aria-hidden="true"
              className="mt-5 flex lg:hidden items-center justify-center gap-2 px-4"
            >
              {scooters.map((scooter, idx) => (
                <span
                  key={scooter.id}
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
