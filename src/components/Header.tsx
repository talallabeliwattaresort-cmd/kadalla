import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types/catalog';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  quoteBagCount: number;
  onOpenQuoteBag: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'Categories' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About Us' },
];

export function Header({
  activePage,
  onNavigate,
  quoteBagCount,
  onOpenQuoteBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#E5DCD4]">
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-2xl font-semibold tracking-tight text-[#3A150F] hover:text-[#521E15] transition-colors whitespace-nowrap shrink-0"
            aria-label="Kadalla home"
          >
            Kadalla
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'text-[#521E15] font-semibold'
                      : 'text-[#56463F] hover:text-[#1C1310]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#521E15] transition-transform duration-200 origin-left ${
                      isCurrent ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenQuoteBag}
              aria-label={
                quoteBagCount > 0
                  ? `Open Quote Bag, ${quoteBagCount} items`
                  : 'Open Quote Bag'
              }
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Quote Bag</span>
              {quoteBagCount > 0 && (
                <span className="ml-2 font-mono tabular-nums text-xs bg-white/18 px-1.5 py-0.5 rounded-sm">
                  {quoteBagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#3A150F] hover:bg-[#F5F0EB] rounded-sm transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-b border-[#E5DCD4] px-5 py-4 shadow-md"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isCurrent = activePage === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center min-h-[44px] px-3 rounded-sm text-base font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#F4EBE6] text-[#521E15] font-semibold'
                          : 'text-[#1C1310] hover:bg-[#FAF7F4]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
