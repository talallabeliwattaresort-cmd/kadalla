import { useState } from 'react';
import { Accessibility, ArrowRight, Check } from 'lucide-react';
import type { DivisionFilter, PageId } from '../types/catalog';

interface FooterProps {
  onNavigate: (page: PageId, division?: DivisionFilter) => void;
  onOpenA11y: () => void;
}

export function Footer({ onNavigate, onOpenA11y }: FooterProps) {
  const [email, setEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('subscribed');
    setEmail('');
  };

  return (
    <footer className="dark-surface texture-mahogany-grain text-[#FAF7F4] border-t border-[#521E15]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/14">
          {/* Column 1: Brand Heritage */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-display text-3xl font-semibold tracking-tight text-white"
            >
              Kadalla
            </a>
            <p className="text-sm leading-relaxed text-[#E9DDD6] max-w-sm">
              A Sri Lankan house of enduring craft uniting Moratuwa solid mahogany joinery, pure
              Ceylon natural latex sleep systems, and workshop-grade power tools under one quiet
              roof.
            </p>
            <p className="text-xs font-mono text-[#D5C2B7]">
              Colombo 07 · Moratuwa · Islandwide Sri Lanka
            </p>
          </div>

          {/* Column 2: Explore Pages */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-[#D5C2B7]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['categories', 'Categories'],
                  ['gallery', 'Gallery'],
                  ['about', 'About Us'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(id);
                    }}
                    className="text-[#FAF7F4] hover:text-[#E8C6B3] underline-offset-4 hover:underline transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Three Divisions */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-[#D5C2B7]">
              Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['furniture', 'Furniture'],
                  ['mattresses', 'Mattresses'],
                  ['powertools', 'Power Tools'],
                ] as [DivisionFilter, string][]
              ).map(([divId, label]) => (
                <li key={divId}>
                  <button
                    type="button"
                    onClick={() => onNavigate('categories', divId)}
                    className="text-left text-[#FAF7F4] hover:text-[#E8C6B3] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Showrooms & Catalog Journal */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-[#D5C2B7]">
                Sri Lanka Showrooms
              </h2>
              <div className="mt-3 space-y-2 text-sm text-[#E9DDD6]">
                <p>
                  <span className="font-medium text-white">Colombo 07 Flagship:</span> 42 Horton
                  Place, Cinnamon Gardens · Daily 9:30 AM – 7:00 PM
                </p>
                <p>
                  <span className="font-medium text-white">Moratuwa Craft Studio:</span> 118 Galle
                  Road, Moratuwa · Mon–Sat 9:00 AM – 6:30 PM
                </p>
                <p className="font-mono text-xs text-[#D5C2B7] pt-1">
                  +94 11 268 4410 · concierge@kadalla.lk
                </p>
              </div>
            </div>

            <form onSubmit={handleSubscribe} noValidate className="pt-2">
              <label
                htmlFor="footer-catalog-email"
                className="block text-xs font-semibold text-[#D5C2B7] mb-2"
              >
                Seasonal Timber &amp; Showroom Catalog
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-catalog-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (newsletterState !== 'idle') setNewsletterState('idle');
                  }}
                  placeholder="your.email@domain.lk"
                  aria-invalid={newsletterState === 'error'}
                  className="flex-1 min-w-0 min-h-[42px] px-3.5 text-sm bg-white/10 text-white placeholder:text-[#D5C2B7] border border-white/25 rounded-sm focus:border-white"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Kadalla catalog updates"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 text-sm font-medium bg-[#FAF7F4] text-[#240D09] hover:bg-white rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Join</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
              {newsletterState === 'error' && (
                <p role="alert" className="mt-1.5 text-xs text-[#F7C5B8]">
                  Please enter a valid email address.
                </p>
              )}
              {newsletterState === 'subscribed' && (
                <p role="status" className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E8F3E8]">
                  <Check size={14} aria-hidden="true" />
                  <span>You are subscribed to Kadalla seasonal releases.</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Quiet Legal & Accessibility Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D5C2B7]">
          <p>© {new Date().getFullYear()} Kadalla Furnishings &amp; Workshop (Pvt) Ltd, Sri Lanka.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenA11y}
              className="inline-flex items-center gap-1.5 min-h-[36px] text-[#FAF7F4] hover:text-[#E8C6B3] underline underline-offset-4 cursor-pointer"
            >
              <Accessibility size={15} aria-hidden="true" />
              <span>Accessibility Settings</span>
            </button>
            <span>WCAG 2.1 AA+ / AAA Contrast</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
