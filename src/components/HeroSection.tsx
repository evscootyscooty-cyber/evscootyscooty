import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../siteConfig';
import { buildWhatsAppUrl, formatGenericWhatsAppMessage } from '../utils/enquiry';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(formatGenericWhatsAppMessage());

  return (
    <section
      id="home"
      className="scroll-mt-[76px] relative overflow-hidden bg-gradient-to-b from-[#EFF5FC] via-[#FAF7F2] to-[#FAF7F2] border-b border-[#181613]/10"
    >
      {/* Subtle golden-hour sunlit aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[820px] h-[340px] rounded-full bg-[#F59E0B]/15 blur-[130px] animate-ev-drift"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#4D7C0F] mb-3.5">
            {SITE_CONFIG.hero.kicker}
          </p>

          <h1
            className="font-display font-bold tracking-tight text-[#181613] leading-[1.06] mb-4"
            style={{ fontSize: 'clamp(2.3rem, 4.8vw, 4.1rem)', textWrap: 'balance' }}
          >
            {SITE_CONFIG.hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl mx-auto mb-7">
            {SITE_CONFIG.hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#181613] bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.97] rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Enquire on WhatsApp</span>
            </a>

            <a
              href="#scooters"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#181613] bg-[#FFFFFF] hover:bg-[#F3EEE6] border border-[#181613]/15 hover:border-[#D97706]/50 active:scale-[0.98] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
            >
              <span>Our Scooters</span>
              <ArrowDownRight className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Compact Golden-Hour Sunlit Showroom Hero Frame */}
        <div className="mt-8 sm:mt-10 max-w-[840px] mx-auto">
          <div className="ev-animated-border rounded-3xl group">
            <div className="relative z-10 aspect-[16/9] rounded-[21px] overflow-hidden bg-[#F3EEE6]">
              <img
                src={SITE_CONFIG.hero.image}
                alt={SITE_CONFIG.hero.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
