import { buildWhatsAppUrl, formatGenericWhatsAppMessage } from '../utils/enquiry';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(formatGenericWhatsAppMessage());

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MK Motors on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-full bg-[#16A34A] hover:bg-[#15803D] hover:-translate-y-0.5 text-[#FFFFFF] font-semibold text-sm shadow-lg shadow-[#181613]/25 active:scale-[0.96] transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
