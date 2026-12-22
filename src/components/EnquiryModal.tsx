import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { ScooterProduct } from '../siteConfig';
import {
  buildWhatsAppUrl,
  EnquiryBatteryChoice,
  formatScooterEnquiryMessage,
  validateEnquiryForm,
  ValidationErrors,
} from '../utils/enquiry';
import { WhatsAppIcon } from './WhatsAppIcon';

interface EnquiryModalProps {
  isOpen: boolean;
  selectedScooter: ScooterProduct | null;
  onClose: () => void;
}

const BATTERY_CHOICES: EnquiryBatteryChoice[] = [
  'Lithium-ion',
  'Lead-acid',
  'Not sure',
];

export function EnquiryModal({
  isOpen,
  selectedScooter,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [batteryType, setBatteryType] = useState<EnquiryBatteryChoice>('Not sure');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedPreview, setFormattedPreview] = useState('');

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const hiddenAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setBatteryType('Not sure');
      setErrors({});
      setSubmittedUrl(null);
      setFormattedPreview('');

      const focusTimer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(focusTimer);
    }
  }, [isOpen, selectedScooter]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      name,
      phone,
      batteryType,
      message,
    };

    const validationErrors = validateEnquiryForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.phone) {
        phoneInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const formatted = formatScooterEnquiryMessage(payload);
    const whatsappUrl = buildWhatsAppUrl(formatted);
    setFormattedPreview(formatted);
    setSubmittedUrl(whatsappUrl);

    window.setTimeout(() => {
      hiddenAnchorRef.current?.click();
    }, 0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181613]/65 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="animate-modal-in w-full max-w-lg rounded-2xl bg-[#FFFFFF] border border-[#181613]/12 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-[#181613]/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4D7C0F] mb-0.5">
              WhatsApp Enquiry
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#181613]"
            >
              Electric Scooter Enquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#181613] hover:bg-[#FAF7F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submittedUrl && (
          <a
            ref={hiddenAnchorRef}
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          >
            Launch WhatsApp
          </a>
        )}

        {submittedUrl ? (
          <div className="p-6 space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FAF7F2] border border-[#16A34A]/35">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#181613]">
                  Your WhatsApp message is ready
                </p>
                <p className="text-sm text-[#57534E] mt-1">
                  If WhatsApp did not open automatically, tap the button below to send your enquiry.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#181613]/10 text-xs sm:text-sm text-[#57534E] whitespace-pre-line font-sans leading-relaxed">
              {formattedPreview}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmittedUrl(null)}
                className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#57534E] hover:text-[#181613] transition-colors cursor-pointer"
              >
                Edit Details
              </button>

              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-sm sm:text-base font-semibold text-[#FFFFFF] bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Open WhatsApp</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-sm font-medium text-[#181613] mb-1.5"
              >
                Your Name <span className="text-[#D97706]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="e.g. Karthik"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                className="w-full px-3.5 py-3 min-h-[46px] text-base text-[#181613] placeholder:text-[#57534E]/60 bg-[#FAF7F2] border border-[#181613]/15 focus:border-[#D97706] focus:outline-none rounded-xl"
              />
              {errors.name && (
                <p id="enquiry-name-error" role="alert" className="text-xs text-[#B91C1C] mt-1.5">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-phone"
                className="block text-sm font-medium text-[#181613] mb-1.5"
              >
                Mobile Number (10 digits) <span className="text-[#D97706]">*</span>
              </label>
              <div className="flex items-stretch">
                <span className="inline-flex items-center px-3.5 text-sm font-medium text-[#57534E] bg-[#F3EEE6] border border-r-0 border-[#181613]/15 rounded-l-xl select-none">
                  +91
                </span>
                <input
                  ref={phoneInputRef}
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                  className="w-full px-3.5 py-3 min-h-[46px] text-base text-[#181613] placeholder:text-[#57534E]/60 bg-[#FAF7F2] border border-[#181613]/15 focus:border-[#D97706] focus:outline-none rounded-r-xl tabular-nums"
                />
              </div>
              {errors.phone && (
                <p id="enquiry-phone-error" role="alert" className="text-xs text-[#B91C1C] mt-1.5">
                  {errors.phone}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="block text-sm font-medium text-[#181613] mb-2">
                Preferred Battery Option
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {BATTERY_CHOICES.map((choice) => {
                  const selected = batteryType === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setBatteryType(choice)}
                      aria-pressed={selected}
                      className={`px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#F59E0B] text-[#181613] border-[#D97706]'
                          : 'bg-[#FAF7F2] text-[#57534E] border-[#181613]/15 hover:text-[#181613]'
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-sm font-medium text-[#181613] mb-1.5"
              >
                Message <span className="text-[#57534E] font-normal">(optional)</span>
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={2}
                placeholder="Ask about test ride, showroom visit, or battery choice..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-base text-[#181613] placeholder:text-[#57534E]/60 bg-[#FAF7F2] border border-[#181613]/15 focus:border-[#D97706] focus:outline-none rounded-xl resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-3 min-h-[46px] text-sm font-medium text-[#57534E] hover:text-[#181613] rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-base font-semibold text-[#181613] bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Send on WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
