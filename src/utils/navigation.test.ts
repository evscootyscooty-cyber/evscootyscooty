import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveActiveSectionId } from './navigation';

const SAMPLE_SECTIONS = [
  { id: 'home', top: 0 },
  { id: 'about', top: 820 },
  { id: 'scooters', top: 1450 },
  { id: 'branches', top: 2250 },
  { id: 'reviews', top: 2950 },
  { id: 'coming-soon', top: 3520 },
  { id: 'contact', top: 4320 },
];

test('resolveActiveSectionId returns home at top and handles empty list', () => {
  assert.equal(
    resolveActiveSectionId({
      sections: [],
      scrollY: 0,
      innerHeight: 900,
      scrollHeight: 4900,
    }),
    'home',
  );

  assert.equal(
    resolveActiveSectionId({
      sections: SAMPLE_SECTIONS,
      scrollY: 0,
      innerHeight: 900,
      scrollHeight: 4900,
    }),
    'home',
  );
});

test('resolveActiveSectionId highlights middle sections accurately as user scrolls', () => {
  assert.equal(
    resolveActiveSectionId({
      sections: SAMPLE_SECTIONS,
      scrollY: 1400,
      innerHeight: 900,
      scrollHeight: 4900,
    }),
    'scooters',
  );

  assert.equal(
    resolveActiveSectionId({
      sections: SAMPLE_SECTIONS,
      scrollY: 2900,
      innerHeight: 900,
      scrollHeight: 4900,
    }),
    'reviews',
  );

  assert.equal(
    resolveActiveSectionId({
      sections: SAMPLE_SECTIONS,
      scrollY: 3480,
      innerHeight: 900,
      scrollHeight: 4900,
    }),
    'coming-soon',
  );
});

test('resolveActiveSectionId switches to contact when scrolled near page bottom', () => {
  assert.equal(
    resolveActiveSectionId({
      sections: SAMPLE_SECTIONS,
      scrollY: 4000,
      innerHeight: 900,
      scrollHeight: 4900,
    }),
    'contact',
  );
});
