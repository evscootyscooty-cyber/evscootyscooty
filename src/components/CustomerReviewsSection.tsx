import { CheckCircle2, ExternalLink, MessageSquareHeart, Star } from 'lucide-react';
import { FormEvent, useRef, useState } from 'react';
import { SITE_CONFIG } from '../siteConfig';
import { buildWhatsAppUrl, formatCustomerReviewMessage } from '../utils/enquiry';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CustomerReviewsSection() {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [errors, setErrors] = useState<{ name?: string; review?: string }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState('');

  const hiddenAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { name?: string; review?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (review.trim().length < 5) {
      nextErrors.review = 'Please write a short review (at least 5 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const formatted = formatCustomerReviewMessage({ name, rating, review });
    const url = buildWhatsAppUrl(formatted);
    setSubmittedPreview(formatted);
    setSubmittedUrl(url);

    window.setTimeout(() => {
      hiddenAnchorRef.current?.click();
    }, 0);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-[76px] bg-[#FAF7F2] border-b border-[#181613]/10 py-14 sm:py-18"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#181613]/10 shadow-xs p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7C0F] flex items-center gap-2">
                <MessageSquareHeart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.customerReviews.kicker}</span>
              </p>

              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181613]"
                style={{ textWrap: 'balance' }}
              >
                {SITE_CONFIG.customerReviews.heading}
              </h2>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {SITE_CONFIG.customerReviews.subtitle}
              </p>

              <div className="pt-1 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#181613]">
                <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#F59E0B] text-[#D97706]" />
                  ))}
                </div>
                <span className="text-[#57534E]">Direct feedback sent to our WhatsApp</span>
              </div>
            </div>

            {/* Right Compact Direct-to-WhatsApp Review Form */}
            <div className="lg:col-span-7">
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
                  Open WhatsApp Review
                </a>
              )}

              {submittedUrl ? (
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#16A34A]/35 p-5 sm:p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-lg font-bold text-[#181613]">
                        Thank you for sharing your review!
                      </p>
                      <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                        If WhatsApp did not open automatically, click below to send your review message.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#181613]/10 text-xs sm:text-sm text-[#57534E] whitespace-pre-line">
                    {submittedPreview}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedUrl(null);
                        setName('');
                        setReview('');
                        setRating(5);
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#57534E] hover:text-[#181613] transition-colors cursor-pointer"
                    >
                      Write Another Review
                    </button>

                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-[#FFFFFF] bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl bg-[#FAF7F2] border border-[#181613]/10 p-5 sm:p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                    <div>
                      <label
                        htmlFor="customer-review-name"
                        className="block text-sm font-medium text-[#181613] mb-1.5"
                      >
                        Your Name <span className="text-[#D97706]">*</span>
                      </label>
                      <input
                        id="customer-review-name"
                        name="reviewerName"
                        type="text"
                        placeholder="e.g. Suresh"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'review-name-error' : undefined}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#181613] placeholder:text-[#57534E]/60 bg-[#FFFFFF] border border-[#181613]/15 focus:border-[#D97706] focus:outline-none rounded-xl"
                      />
                      {errors.name && (
                        <p id="review-name-error" role="alert" className="text-xs text-[#B91C1C] mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#181613] mb-1.5">
                        Your Rating
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Star rating"
                        className="flex items-center gap-1.5 min-h-[44px] px-3 bg-[#FFFFFF] border border-[#181613]/15 rounded-xl"
                      >
                        {[1, 2, 3, 4, 5].map((value) => {
                          const active = value <= rating;
                          return (
                            <button
                              key={value}
                              type="button"
                              role="radio"
                              aria-checked={rating === value}
                              aria-label={`${value} star${value > 1 ? 's' : ''}`}
                              onClick={() => setRating(value)}
                              className="p-1 cursor-pointer transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D97706] rounded"
                            >
                              <Star
                                className={`w-5 h-5 transition-colors ${
                                  active
                                    ? 'fill-[#F59E0B] text-[#D97706]'
                                    : 'text-[#181613]/20 hover:text-[#D97706]/60'
                                }`}
                              />
                            </button>
                          );
                        })}
                        <span className="ml-auto text-xs font-semibold text-[#57534E] tabular-nums">
                          {rating}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="customer-review-text"
                      className="block text-sm font-medium text-[#181613] mb-1.5"
                    >
                      Your Review <span className="text-[#D97706]">*</span>
                    </label>
                    <textarea
                      id="customer-review-text"
                      name="reviewText"
                      rows={3}
                      placeholder="Tell us about your scooter ride, showroom visit, or service..."
                      value={review}
                      onChange={(e) => {
                        setReview(e.target.value);
                        if (errors.review) setErrors((prev) => ({ ...prev, review: undefined }));
                      }}
                      aria-invalid={Boolean(errors.review)}
                      aria-describedby={errors.review ? 'review-text-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#181613] placeholder:text-[#57534E]/60 bg-[#FFFFFF] border border-[#181613]/15 focus:border-[#D97706] focus:outline-none rounded-xl resize-none"
                    />
                    {errors.review && (
                      <p id="review-text-error" role="alert" className="text-xs text-[#B91C1C] mt-1">
                        {errors.review}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm sm:text-base font-semibold text-[#FFFFFF] bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181613]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>{SITE_CONFIG.customerReviews.ctaLabel}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
