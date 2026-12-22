import { ExternalLink, MapPin, Store } from 'lucide-react';
import { BranchLocation, SITE_CONFIG } from '../siteConfig';
import { buildWhatsAppUrl, formatSubDealerContactMessage, isValidMapLink } from '../utils/enquiry';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BranchesSection() {
  const allLocations: BranchLocation[] = [
    SITE_CONFIG.mainShowroom,
    ...SITE_CONFIG.otherBranches,
  ];
  const subDealerHref = buildWhatsAppUrl(formatSubDealerContactMessage());

  return (
    <section
      id="branches"
      className="scroll-mt-[76px] bg-[#FFFFFF] border-b border-[#181613]/10 py-16 sm:py-22"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] mb-2">
              Visit Us
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181613]"
              style={{ textWrap: 'balance' }}
            >
              Our Showroom &amp; Branches
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] mt-2">
              Visit our Ponneri showroom or our nearby branches in Manjankaranai and Minjur.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allLocations.map((location, index) => {
            const hasMapLink = isValidMapLink(location.mapUrl);
            const label = location.isMain
              ? 'Our Showroom'
              : `Branch 0${index}`;

            return (
              <Reveal key={location.id} delayMs={index * 60}>
                <article
                  className={`ev-card-interactive h-full flex flex-col justify-between gap-5 p-6 rounded-2xl border shadow-xs ${
                    location.isMain
                      ? 'bg-[#FAF7F2] border-[#D97706]/40 hover:border-[#D97706]'
                      : 'bg-[#FAF7F2] border-[#181613]/10 hover:border-[#D97706]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#181613] mb-2">
                      {location.name}
                    </h3>

                    <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {location.address}
                    </p>
                  </div>

                  <div>
                    {hasMapLink ? (
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Get Directions to ${location.name}`}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#181613] bg-[#FFFFFF] hover:bg-[#181613] hover:text-[#FAF7F2] border border-[#181613]/15 hover:border-[#181613] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#57534E] bg-[#FFFFFF] border border-[#181613]/10 rounded-xl">
                        Map Link Coming Soon
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Highlighted Sub-Dealer Opportunity Callout */}
        <Reveal delayMs={180}>
          <div className="mt-8 rounded-2xl bg-[#FAF7F2] border border-[#D97706]/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] mb-1.5 flex items-center gap-2">
                <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.subDealer.kicker}</span>
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#181613]">
                {SITE_CONFIG.subDealer.heading}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] mt-1.5">
                {SITE_CONFIG.subDealer.body}
              </p>
            </div>

            <a
              href={subDealerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-[#181613] bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.97] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{SITE_CONFIG.subDealer.ctaLabel}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
