import { Clock, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../siteConfig';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-[76px] bg-[#FFFFFF] border-b border-[#181613]/10 py-16 sm:py-22"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <div
              aria-hidden="true"
              className="w-10 h-[2.5px] bg-[#F59E0B] mx-auto mb-5 rounded-full"
            />

            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#4D7C0F] mb-3">
              About {SITE_CONFIG.brandName}
            </p>

            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181613] mb-5"
              style={{ textWrap: 'balance' }}
            >
              {SITE_CONFIG.about.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl mx-auto">
              {SITE_CONFIG.about.body}
            </p>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border border-[#181613]/10 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FFFFFF] border border-[#D97706]/30 shadow-xs flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#D97706]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#D97706] mb-1">
                    {SITE_CONFIG.about.timingLabel}
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#181613] tabular-nums">
                    {SITE_CONFIG.about.timingHours}
                  </p>
                  <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                    Open daily for test rides and enquiries.
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border border-[#D97706]/35 shadow-xs flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#D97706]/35 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#4D7C0F]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] mb-1">
                    Service Promise
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#181613]">
                    {SITE_CONFIG.about.serviceLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                    {SITE_CONFIG.about.serviceSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
