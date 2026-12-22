import { BatteryType, SITE_CONFIG } from '../siteConfig';

export type EnquiryBatteryChoice = BatteryType | 'Not sure';

export interface EnquiryFormData {
  name: string;
  phone: string;
  model?: string;
  batteryType: EnquiryBatteryChoice;
  message?: string;
}

export interface ValidationErrors {
  name?: string;
  phone?: string;
}

/**
 * Strips spaces, hyphens, parentheses, and an optional +91 / 91 / leading 0
 * country prefix when the user pastes an Indian mobile number.
 */
export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates a 10-digit Indian mobile number (must start with 6, 7, 8, or 9).
 */
export function validateIndianPhone(input: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = normalizeIndianPhone(input.trim());
  if (!normalized) {
    return {
      valid: false,
      normalized,
      error: 'Please enter your 10-digit mobile number.',
    };
  }
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Enter a valid 10-digit Indian mobile number (starts with 6–9).',
    };
  }
  return { valid: true, normalized };
}

/**
 * Validates the scooter enquiry form fields.
 */
export function validateEnquiryForm(data: EnquiryFormData): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedName = data.name.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const phoneCheck = validateIndianPhone(data.phone);
  if (!phoneCheck.valid) {
    errors.phone = phoneCheck.error;
  }

  return errors;
}

/**
 * Formats the prefilled WhatsApp message for a scooter enquiry.
 */
export function formatScooterEnquiryMessage(data: EnquiryFormData): string {
  const cleanName = data.name.trim();
  const { normalized } = validateIndianPhone(data.phone);
  const cleanModel = data.model?.trim();
  const cleanMessage = data.message?.trim();

  const lines = [
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about an electric scooter.`,
    '',
    `Name: ${cleanName}`,
    `Phone: +91 ${normalized}`,
  ];

  if (cleanModel) {
    lines.push(`Scooter: ${cleanModel}`);
  }

  lines.push(`Battery Option: ${data.batteryType}`);

  if (cleanMessage) {
    lines.push(`Message: ${cleanMessage}`);
  }

  return lines.join('\n');
}

/**
 * Formats the generic floating WhatsApp button message.
 */
export function formatGenericWhatsAppMessage(): string {
  return `Hello ${SITE_CONFIG.brandName}, I am interested in your electric scooters in Ponneri (${SITE_CONFIG.startingPriceText}). Please share details.`;
}

/**
 * Formats the "Notify me on WhatsApp" message for upcoming EV brands.
 */
export function formatUpcomingBrandsNotifyMessage(): string {
  return `Hello ${SITE_CONFIG.brandName}, please notify me on WhatsApp when the upcoming ${SITE_CONFIG.comingSoon.brands.join(' and ')} (${SITE_CONFIG.comingSoon.modelCountLabel}) scooters launch!`;
}

/**
 * Formats the direct WhatsApp message for "Book Appointment".
 */
export function formatBookAppointmentMessage(): string {
  return `Hello ${SITE_CONFIG.brandName}, I would like to book an appointment to visit your Ponneri showroom and check out your electric scooters.`;
}

/**
 * Formats the direct WhatsApp message for "Book a Callback".
 */
export function formatBookCallbackMessage(): string {
  return `Hello ${SITE_CONFIG.brandName}, please book a callback for me on this number to share details about your electric scooters.`;
}

/**
 * Builds a wa.me deep link with a URL-encoded prefilled message.
 */
export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = SITE_CONFIG.contact.whatsappNumber,
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Checks whether a configured map URL is an active HTTP(S) link rather than
 * an unfilled placeholder like "[ADD MAP LINK]".
 */
export function isValidMapLink(url: string): boolean {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed);
}

/**
 * Returns the names of scooter models whose image path is empty or failed to load.
 */
export function getMissingImageModels(
  scooters: ReadonlyArray<{ id: string; name: string; image: string }>,
  failedIds: Record<string, boolean> = {},
): string[] {
  return scooters
    .filter((item) => !item.image.trim() || Boolean(failedIds[item.id]))
    .map((item) => item.name);
}

/**
 * Applies per-scooter battery name overrides while keeping the scooty's image,
 * name, and key specs unchanged.
 */
export function applyBatteryOverrides<T extends { id: string; batteryType: BatteryType }>(
  scooters: ReadonlyArray<T>,
  overrides: Partial<Record<string, BatteryType>>,
): T[] {
  return scooters.map((scooter) => {
    const nextBattery = overrides[scooter.id];
    if (!nextBattery || nextBattery === scooter.batteryType) {
      return scooter;
    }
    return { ...scooter, batteryType: nextBattery };
  });
}

/**
 * Formats the direct WhatsApp message for Sub-Dealer inquiries.
 */
export function formatSubDealerContactMessage(): string {
  return `Hello ${SITE_CONFIG.brandName}, I saw that sub-dealers are welcome and would like to join as a partner. Please share sub-dealer partnership details.`;
}

export interface CustomerReviewData {
  name: string;
  rating: number;
  review: string;
}

/**
 * Formats a customer's review and star rating for direct WhatsApp submission.
 */
export function formatCustomerReviewMessage(data: CustomerReviewData): string {
  const cleanName = data.name.trim();
  const cleanReview = data.review.trim();
  const clampedRating = Math.min(5, Math.max(1, Math.round(data.rating)));
  const stars = '★'.repeat(clampedRating) + '☆'.repeat(5 - clampedRating);

  return [
    `Hello ${SITE_CONFIG.brandName}, here is my customer review:`,
    '',
    `Name: ${cleanName}`,
    `Rating: ${stars} (${clampedRating}/5)`,
    `Review: ${cleanReview}`,
  ].join('\n');
}

/**
 * Computes the next slide index with circular wrap-around for gallery swiping.
 */
export function getWrappedSlideIndex(
  currentIndex: number,
  delta: number,
  total: number,
): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

/**
 * Returns the shortest signed circular offset in [-floor(total/2), +floor(total/2)]
 * so left/right flanking slides frame the active center slide symmetrically.
 */
export function getCircularSlideOffset(
  index: number,
  activeIndex: number,
  total: number,
): number {
  if (total <= 0) return 0;
  let offset = (index - activeIndex) % total;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}
