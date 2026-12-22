/**
 * ============================================================================
 * M K MOTORS — EDITABLE SITE CONFIGURATION
 * ============================================================================
 * Change phone numbers, WhatsApp, branch links, and images here without
 * touching any layout code.
 */

export type BatteryType = 'Lithium-ion' | 'Lead-acid';

export interface ScooterProduct {
  id: string;
  image: string;
  alt: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  address: string;
  mapUrl: string;
  isMain?: boolean;
}

export interface UpcomingScooterSlide {
  id: string;
  image: string;
  alt: string;
}

export const SITE_CONFIG = {
  brandName: 'M K Motors',
  locationLabel: 'Ponneri, Tamil Nadu',
  /** Shown cleanly in the Our Scooters lineup header */
  startingPriceText: 'Starting from ₹45,000',
  batteryOptionsNote: 'Available with Lithium-ion & Lead-acid batteries across all scooters.',

  contact: {
    phoneDisplay: '+91 90806 90221',
    phoneHref: 'tel:+919080690221',
    whatsappNumber: '919080690221',
    email: 'mkmotors1706@gmail.com',
    instagramHandle: '@mkmotors_official',
    instagramUrl: 'https://instagram.com/mkmotors_official',
  },

  hero: {
    kicker: '100% Electric · Lithium-ion & Lead-acid',
    headline: 'Smooth, Quiet Electric Rides.',
    subheadline:
      'Everyday electric scooters crafted for effortless commuting—available in Lithium-ion and Lead-acid options.',
    image: '/src/assets/images/hero_daylight_terrace_1797865369352.jpg',
    imageAlt: 'M K Motors electric scooter lineup in bright golden-hour daylight',
  },

  /** Short & sweet 2–3 lines + Branch Timing + Best Service highlight */
  about: {
    heading: 'Built Around Practical Electric Mobility',
    body: 'M K Motors is an electric two-wheeler dealership offering dependable scooters in both Lithium-ion and Lead-acid battery options. We help riders choose a model that fits their daily commute with straightforward guidance and dedicated after-sales care.',
    timingLabel: 'Branch Timing',
    timingHours: '10:30 AM – 7:30 PM',
    serviceLabel: 'Best Service Providing',
    serviceSummary: 'Dedicated EV maintenance, battery checkups & trusted local after-sales care.',
  },

  /** The 4 scooters in bright sunlit 9:16 Shorts/Reels portrait framing */
  scooters: [
    {
      id: 'scooter-1',
      image: '/src/assets/images/scooter_portrait_1_1797867375916.jpg',
      alt: 'Electric scooter on a sunlit terrace at M K Motors',
    },
    {
      id: 'scooter-2',
      image: '/src/assets/images/scooter_portrait_2_1797867375646.jpg',
      alt: 'Electric scooter on an elevated golden-hour rooftop terrace at M K Motors',
    },
    {
      id: 'scooter-3',
      image: '/src/assets/images/scooter_portrait_3_1797867377239.jpg',
      alt: 'Electric scooter in a sunlit architectural courtyard at M K Motors',
    },
    {
      id: 'scooter-4',
      image: '/src/assets/images/scooter_portrait_4_1797867377837.jpg',
      alt: 'Electric scooter along a bright sunlit promenade at M K Motors',
    },
  ] satisfies ScooterProduct[],

  /** Location 1: Ponneri (Our Showroom) */
  mainShowroom: {
    id: 'our-showroom',
    name: 'Ponneri Showroom',
    address: "Opp. to St. John's School, No.180/2B, Durga Nagar, Ponneri, Tamil Nadu - 601204",
    mapUrl: 'https://maps.app.goo.gl/Nf9PN6V1zXMKSKkM7?g_st=ac',
    isMain: true,
  } satisfies BranchLocation,

  /** Locations 2 & 3: Manjankaranai & Minjur */
  otherBranches: [
    {
      id: 'branch-1',
      name: 'Manjankaranai Showroom',
      address: 'Opp. to Vels Hospital, Manjankaranai (Tirupati Road, near PITSTOP Food Court)',
      mapUrl: 'https://maps.app.goo.gl/SkBk9s1LfkPvXHhL7',
    },
    {
      id: 'branch-2',
      name: 'Minjur Showroom',
      address: 'Near Ezhil Mandapam, Minjur',
      mapUrl: 'https://maps.app.goo.gl/We6dR58sFXN68jkK6?g_st=ac',
    },
  ] satisfies BranchLocation[],

  /** Sub-dealer partnership invitation */
  subDealer: {
    kicker: 'Sub-Dealers Welcome',
    heading: 'Sub-Dealers Welcome — Grow With Us',
    body: 'Anyone interested in partnering with M K Motors is warmly invited to join us as a sub-dealer. Reach out directly on WhatsApp to start your dealership journey.',
    ctaLabel: 'Join as a Sub-Dealer',
  },

  /** Customer Reviews section (direct WhatsApp submission, zero database) */
  customerReviews: {
    kicker: 'Customer Feedback',
    heading: 'Customer Reviews',
    subtitle:
      'Have you ridden or serviced your electric scooter with M K Motors? Share your honest review directly with our team on WhatsApp.',
    ctaLabel: 'Send Review on WhatsApp',
  },

  /** Upcoming Scooters horizontal swipe showcase — bright sunlit 9:16 portrait framing */
  comingSoon: {
    kicker: 'Upcoming EV Brands',
    heading: 'Upcoming Scooters',
    modelCountLabel: '10 Scooters',
    brands: ['Revotronix Pulse', 'Goeen EV'],
    ctaLabel: 'Notify me on WhatsApp',
    slides: [
      {
        id: 'upcoming-1',
        image: '/src/assets/images/upcoming_portrait_chalo_1797867424595.jpg',
        alt: 'Upcoming electric vehicle showcase 1 in golden-hour daylight',
      },
      {
        id: 'upcoming-2',
        image: '/src/assets/images/upcoming_portrait_red_1797867424024.jpg',
        alt: 'Upcoming electric scooter showcase 2 on a sunlit terrace',
      },
      {
        id: 'upcoming-3',
        image: '/src/assets/images/upcoming_portrait_white_green_1797867425351.jpg',
        alt: 'Upcoming electric scooter showcase 3 on a bright stone patio',
      },
      {
        id: 'upcoming-4',
        image: '/src/assets/images/upcoming_portrait_teal_green_1797867424989.jpg',
        alt: 'Upcoming electric scooter showcase 4 on a hillside sunlit deck',
      },
      {
        id: 'upcoming-5',
        image: '/src/assets/images/upcoming_portrait_go2_1797867425795.jpg',
        alt: 'Upcoming electric scooter showcase 5 in a bright garden plaza',
      },
    ] satisfies UpcomingScooterSlide[],
  },
} as const;
