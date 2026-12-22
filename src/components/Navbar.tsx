import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../siteConfig';
import { resolveActiveSectionId } from '../utils/navigation';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export const NAV_LINKS: ReadonlyArray<{ href: string; id: string; label: string }> = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#scooters', id: 'scooters', label: 'Scooters' },
  { href: '#branches', id: 'branches', label: 'Branches' },
  { href: '#reviews', id: 'reviews', label: 'Reviews' },
  { href: '#coming-soon', id: 'coming-soon', label: 'Upcoming' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  const scrollLockRef = useRef<{
    id: string;
    until: number;
    settledScrollY: number | null;
  } | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const lockActiveForNavigation = useCallback((targetId: string) => {
    setActiveId(targetId);

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }

    scrollLockRef.current = {
      id: targetId,
      until: Date.now() + 950,
      settledScrollY: null,
    };

    settleTimerRef.current = window.setTimeout(() => {
      if (scrollLockRef.current?.id === targetId) {
        scrollLockRef.current = {
          id: targetId,
          until: Date.now(),
          settledScrollY: window.scrollY,
        };
      }
    }, 950);
  }, []);

  useEffect(() => {
    const getSections = () =>
      NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return null;
        return {
          id: link.id,
          top: el.getBoundingClientRect().top + window.scrollY,
        };
      }).filter((item): item is { id: string; top: number } => item !== null);

    const handleScroll = () => {
      const lock = scrollLockRef.current;
      const now = Date.now();

      if (lock) {
        if (now < lock.until) {
          return;
        }
        if (lock.settledScrollY === null) {
          lock.settledScrollY = window.scrollY;
          return;
        }
        if (Math.abs(window.scrollY - lock.settledScrollY) < 72) {
          return;
        }
        scrollLockRef.current = null;
      }

      const nextActive = resolveActiveSectionId({
        sections: getSections(),
        scrollY: window.scrollY,
        innerHeight: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
        headerOffset: 120,
      });
      setActiveId(nextActive);
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (NAV_LINKS.some((link) => link.id === hashId)) {
        lockActiveForNavigation(hashId);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);

    if (window.location.hash) {
      handleHashChange();
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, [lockActiveForNavigation]);

  const handleLinkClick = (id: string) => {
    lockActiveForNavigation(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-[#181613]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3 md:gap-4">
        <a
          href="#home"
          aria-label={`${SITE_CONFIG.brandName} Home`}
          onClick={() => handleLinkClick('home')}
          className="rounded-lg transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] shrink-0"
        >
          <BrandLogo theme="light" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-1.5 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => handleLinkClick(link.id)}
                className={`relative inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] group ${
                  isActive
                    ? 'bg-[#F59E0B]/18 text-[#181613] font-semibold ring-1 ring-[#D97706]/45'
                    : 'hover:bg-[#F3EEE6]/80 hover:text-[#181613]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0"
                  />
                )}
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 right-2.5 bottom-0.5 h-[2.5px] bg-gradient-to-r from-[#D97706] to-[#F59E0B] rounded-full origin-left transition-transform duration-200 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="px-3.5 sm:px-4 py-2 sm:py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[#FAF7F2] bg-[#181613] hover:bg-[#D97706] hover:text-[#181613] active:scale-[0.97] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#181613] border border-[#181613]/15 rounded-xl hover:bg-[#F3EEE6] active:scale-[0.95] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="animate-drawer-in md:hidden bg-[#FFFFFF] border-b border-[#181613]/10 px-4 py-3 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3.5 py-3 min-h-[44px] flex items-center justify-between text-base font-medium rounded-xl transition-all duration-150 active:scale-[0.99] ${
                    isActive
                      ? 'bg-[#F59E0B]/15 text-[#181613] font-semibold ring-1 ring-[#D97706]/40'
                      : 'text-[#181613] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#D97706]"
                      />
                    )}
                    <span>{link.label}</span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-4 rounded-full bg-[#D97706]"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
