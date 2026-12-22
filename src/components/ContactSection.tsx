import { ArrowUpRight, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../siteConfig';
import {
  buildWhatsAppUrl,
  formatBookAppointmentMessage,
} from '../utils/enquiry';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const whatsappBookingHref = buildWhatsAppUrl(formatBookAppointmentMessage());

  return (
    <footer
      id="contact"
      className="scroll-mt-[76px] bg-[#FAF7F2] text-[#181613] pt-16 sm:pt-20 pb-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-10 border-b border-[#181613]/10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] mb-2">
                Contact Us
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181613]"
                style={{ textWrap: 'balance' }}
              >
                Ready to Ride? Talk to {SITE_CONFIG.brandName}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] mt-2.5">
                Book your showroom visit or test ride in Ponneri with a quick call or WhatsApp message.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2.5">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#D97706]">
                Appointment Booking
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-[#181613] bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.97] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Booking</span>
                </a>

                <a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-[#FFFFFF] bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.97] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3 Direct Contact Cards — Unified Crisp White Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          <Reveal delayMs={0}>
            <div className="ev-card-interactive h-full p-6 rounded-2xl bg-[#FFFFFF] border border-[#181613]/10 hover:border-[#D97706]/50 shadow-xs flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-1.5">
                  Direct Call
                </p>
                <p className="font-display text-xl font-bold text-[#181613] tabular-nums mb-1">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
                <p className="text-sm text-[#57534E]">
                  Call us directly for showroom enquiries and availability.
                </p>
              </div>

              <div>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#181613] bg-[#FAF7F2] hover:bg-[#181613] hover:text-[#FAF7F2] border border-[#181613]/15 hover:border-[#181613] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="ev-card-interactive h-full p-6 rounded-2xl bg-[#FFFFFF] border border-[#181613]/10 hover:border-[#D97706]/50 shadow-xs flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-1.5">
                  Email &amp; Instagram
                </p>
                <p className="font-display text-lg font-bold text-[#181613] break-all mb-1">
                  {SITE_CONFIG.contact.email}
                </p>
                <p className="text-sm text-[#57534E]">
                  Follow {SITE_CONFIG.contact.instagramHandle} for showroom updates.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#181613] bg-[#FAF7F2] hover:bg-[#F3EEE6] border border-[#181613]/15 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <Mail className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#181613] bg-[#FAF7F2] hover:bg-[#F3EEE6] border border-[#181613]/15 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <Instagram className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="md:col-span-2 lg:col-span-1">
            <div className="ev-card-interactive h-full p-6 rounded-2xl bg-[#FFFFFF] border border-[#181613]/10 hover:border-[#D97706]/50 shadow-xs flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-1.5">
                  Our Showroom
                </p>
                <p className="font-display text-lg font-bold text-[#181613] mb-1">
                  {SITE_CONFIG.mainShowroom.name}
                </p>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {SITE_CONFIG.mainShowroom.address}
                </p>
              </div>

              <div>
                <a
                  href={SITE_CONFIG.mainShowroom.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#181613] bg-[#FAF7F2] hover:bg-[#181613] hover:text-[#FAF7F2] border border-[#181613]/15 hover:border-[#181613] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="pt-8 border-t border-[#181613]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#57534E]">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" theme="light" />
            <span aria-hidden="true" className="text-[#181613]/25">·</span>
            <span>{SITE_CONFIG.locationLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#home" className="hover:text-[#181613] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#181613] transition-colors">About</a>
            <a href="#scooters" className="hover:text-[#181613] transition-colors">Our Scooters</a>
            <a href="#branches" className="hover:text-[#181613] transition-colors">Branches</a>
            <a href="#reviews" className="hover:text-[#181613] transition-colors">Reviews</a>
            <a href="#coming-soon" className="hover:text-[#181613] transition-colors">Coming Soon</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
