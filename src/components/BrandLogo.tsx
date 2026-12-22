interface BrandLogoProps {
  size?: 'sm' | 'md';
  theme?: 'light' | 'dark';
}

export function BrandLogo({ size = 'md', theme = 'light' }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8 sm:w-9 sm:h-9';
  const mkSize = size === 'sm' ? 'text-base' : 'text-base sm:text-lg';
  const motorsSize = size === 'sm' ? 'text-xs' : 'text-xs sm:text-sm';
  const isLight = theme === 'light';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap shrink-0">
      {/* Precision geometric MK EV emblem */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={`${iconBox} shrink-0`}
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#181613"
          stroke="#F59E0B"
          strokeOpacity="0.6"
          strokeWidth="1.25"
        />
        <path
          d="M7.5 24.5V11.5L12 18.2L16.5 11.5V24.5"
          stroke="#FAF7F2"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 11.5V24.5M28.5 11.5L23 18L28.5 24.5"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="inline-flex items-baseline gap-2 leading-none">
        <span
          className={`font-display ${mkSize} font-bold tracking-[0.14em] inline-flex items-baseline ${
            isLight ? 'text-[#181613]' : 'text-[#FAF7F2]'
          }`}
        >
          <span>M</span>
          <span className="ml-1.5">K</span>
        </span>
        <span
          className={`font-display ${motorsSize} font-semibold tracking-[0.18em] uppercase ${
            isLight ? 'text-[#D97706]' : 'text-[#F59E0B]'
          }`}
        >
          Motors
        </span>
      </span>
    </span>
  );
}
