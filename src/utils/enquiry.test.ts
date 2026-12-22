import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyBatteryOverrides,
  buildWhatsAppUrl,
  formatBookAppointmentMessage,
  formatBookCallbackMessage,
  formatCustomerReviewMessage,
  formatGenericWhatsAppMessage,
  formatScooterEnquiryMessage,
  formatSubDealerContactMessage,
  formatUpcomingBrandsNotifyMessage,
  getCircularSlideOffset,
  getMissingImageModels,
  getWrappedSlideIndex,
  isValidMapLink,
  normalizeIndianPhone,
  validateEnquiryForm,
  validateIndianPhone,
} from './enquiry';

test('normalizeIndianPhone strips +91, 0 prefix, spaces, and dashes', () => {
  assert.equal(normalizeIndianPhone('+91 90806-90221'), '9080690221');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('98765 43210'), '9876543210');
});

test('validateIndianPhone accepts valid 10-digit Indian mobile numbers (6-9)', () => {
  assert.deepEqual(validateIndianPhone('9080690221'), {
    valid: true,
    normalized: '9080690221',
  });
  assert.deepEqual(validateIndianPhone('+91 63800 12345'), {
    valid: true,
    normalized: '6380012345',
  });
});

test('validateIndianPhone rejects empty, short, or non-Indian-mobile numbers', () => {
  assert.equal(validateIndianPhone('').valid, false);
  assert.equal(validateIndianPhone('98765').valid, false);
  assert.equal(validateIndianPhone('1234567890').valid, false);
  assert.equal(validateIndianPhone('5123456789').valid, false);
  assert.equal(validateIndianPhone('9876543210123').valid, false);
});

test('validateEnquiryForm returns clear field errors and passes when valid', () => {
  const invalid = validateEnquiryForm({
    name: ' ',
    phone: '12345',
    batteryType: 'Lithium-ion',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);

  const valid = validateEnquiryForm({
    name: 'Karthik',
    phone: '9876543210',
    batteryType: 'Lithium-ion',
    message: 'Looking for test ride',
  });
  assert.deepEqual(valid, {});
});

test('formatScooterEnquiryMessage includes all submitted fields cleanly', () => {
  const msg = formatScooterEnquiryMessage({
    name: 'Arun Kumar',
    phone: '+91 98765 43210',
    batteryType: 'Lead-acid',
    message: 'Available in Ponneri?',
  });

  assert.match(msg, /M K Motors/);
  assert.match(msg, /Name: Arun Kumar/);
  assert.match(msg, /Phone: \+91 9876543210/);
  assert.match(msg, /Battery Option: Lead-acid/);
  assert.match(msg, /Message: Available in Ponneri\?/);
});

test('buildWhatsAppUrl encodes message for wa.me/919080690221', () => {
  const url = buildWhatsAppUrl(formatUpcomingBrandsNotifyMessage());
  assert.ok(url.startsWith('https://wa.me/919080690221?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Revotronix Pulse/i);
  assert.match(decoded, /Goeen EV/i);

  const genericUrl = buildWhatsAppUrl(formatGenericWhatsAppMessage());
  assert.ok(genericUrl.startsWith('https://wa.me/919080690221?text='));
});

test('Task 2: Book Appointment and Book a Callback build direct WhatsApp links', () => {
  const appointmentUrl = buildWhatsAppUrl(formatBookAppointmentMessage());
  assert.ok(appointmentUrl.startsWith('https://wa.me/919080690221?text='));
  assert.match(decodeURIComponent(appointmentUrl.split('?text=')[1]), /book an appointment/i);

  const callbackUrl = buildWhatsAppUrl(formatBookCallbackMessage());
  assert.ok(callbackUrl.startsWith('https://wa.me/919080690221?text='));
  assert.match(decodeURIComponent(callbackUrl.split('?text=')[1]), /book a callback/i);
});

test('Sub-Dealer Contact builds direct WhatsApp link', () => {
  const subDealerUrl = buildWhatsAppUrl(formatSubDealerContactMessage());
  assert.ok(subDealerUrl.startsWith('https://wa.me/919080690221?text='));
  assert.match(decodeURIComponent(subDealerUrl.split('?text=')[1]), /sub-dealers are welcome/i);
});

test('Customer Review formats stars, name, and message into direct WhatsApp URL', () => {
  const reviewUrl = buildWhatsAppUrl(
    formatCustomerReviewMessage({
      name: 'Praveen',
      rating: 5,
      review: 'Smooth scooter delivery and friendly Ponneri showroom service.',
    }),
  );
  assert.ok(reviewUrl.startsWith('https://wa.me/919080690221?text='));
  const decoded = decodeURIComponent(reviewUrl.split('?text=')[1]);
  assert.match(decoded, /Name: Praveen/);
  assert.match(decoded, /5\/5/);
  assert.match(decoded, /Smooth scooter delivery/);
});

test('getWrappedSlideIndex wraps circularly across 5 upcoming scooter slides', () => {
  assert.equal(getWrappedSlideIndex(0, -1, 5), 4);
  assert.equal(getWrappedSlideIndex(4, 1, 5), 0);
  assert.equal(getWrappedSlideIndex(2, 1, 5), 3);
  assert.equal(getWrappedSlideIndex(0, 1, 0), 0);
});

test('getCircularSlideOffset computes shortest signed symmetrical offsets', () => {
  assert.equal(getCircularSlideOffset(0, 0, 5), 0);
  assert.equal(getCircularSlideOffset(1, 0, 5), 1);
  assert.equal(getCircularSlideOffset(4, 0, 5), -1);
  assert.equal(getCircularSlideOffset(3, 0, 5), -2);
  assert.equal(getCircularSlideOffset(0, 4, 5), 1);
  assert.equal(getCircularSlideOffset(0, 0, 0), 0);
});

test('Task 1: getMissingImageModels returns only models with empty or failed images', () => {
  const sample = [
    { id: 'model-1', name: '[MODEL 1] — City Sage', image: '/a.jpg' },
    { id: 'model-2', name: '[MODEL 2] — Guard Smart', image: '' },
    { id: 'model-3', name: '[MODEL 3] — Silver Dual', image: '/c.jpg' },
  ];

  assert.deepEqual(getMissingImageModels(sample, {}), ['[MODEL 2] — Guard Smart']);
  assert.deepEqual(getMissingImageModels(sample, { 'model-3': true }), [
    '[MODEL 2] — Guard Smart',
    '[MODEL 3] — Silver Dual',
  ]);
  assert.deepEqual(
    getMissingImageModels([sample[0], sample[2]], {}),
    [],
  );
});

test('Task 3: applyBatteryOverrides keeps one scooty intact and changes battery name alone', () => {
  const sample = [
    {
      id: 'model-1',
      name: '[MODEL 1] — City Sage',
      batteryType: 'Lithium-ion' as const,
      image: '/a.jpg',
      keySpecs: ['Sage Green & White Body'],
    },
    {
      id: 'model-2',
      name: '[MODEL 2] — Guard Smart',
      batteryType: 'Lead-acid' as const,
      image: '/b.jpg',
      keySpecs: ['Chrome Protective Guard'],
    },
  ];

  const updated = applyBatteryOverrides(sample, { 'model-1': 'Lead-acid' });
  assert.equal(updated[0].name, '[MODEL 1] — City Sage');
  assert.equal(updated[0].image, '/a.jpg');
  assert.deepEqual(updated[0].keySpecs, ['Sage Green & White Body']);
  assert.equal(updated[0].batteryType, 'Lead-acid');
  assert.equal(updated[1].batteryType, 'Lead-acid');
});

test('isValidMapLink distinguishes real URLs from [ADD MAP LINK] placeholder', () => {
  assert.equal(isValidMapLink('https://maps.app.goo.gl/Yo9komP8vDMHtQXCA'), true);
  assert.equal(isValidMapLink('[ADD MAP LINK]'), false);
  assert.equal(isValidMapLink(''), false);
});
