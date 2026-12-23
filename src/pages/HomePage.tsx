import { useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CRAFT_IMAGE_URL, DIVISIONS, HERO_IMAGE_URL, PRODUCTS } from '../data/catalog';
import type { DivisionFilter, PageId, ProductItem } from '../types/catalog';
import { filterProducts, getDivisionCounts, getDivisionLabel } from '../utils/catalog';
import { DivisionSelector } from '../components/DivisionSelector';
import { ProductCard } from '../components/ProductCard';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  division: DivisionFilter;
  onDivisionChange: (next: DivisionFilter) => void;
  onNavigate: (page: PageId, division?: DivisionFilter) => void;
  onInspectProduct: (product: ProductItem) => void;
  onQuickAddProduct: (product: ProductItem) => void;
  onScrollToGallery: () => void;
  reducedMotion: boolean;
}

export function HomePage({
  division,
  onDivisionChange,
  onNavigate,
  onInspectProduct,
  onQuickAddProduct,
  onScrollToGallery,
  reducedMotion,
}: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const galleryGridRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => getDivisionCounts(PRODUCTS), []);

  const visibleGalleryProducts = useMemo(() => {
    const matched = filterProducts(PRODUCTS, { division, sort: 'featured' });
    return division === 'all' ? matched.slice(0, 6) : matched;
  }, [division]);

  // Hero & scroll-triggered GSAP choreography
  useLayoutEffect(() => {
    if (reducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-reveal]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '[data-hero-image]',
        { scale: 1.045, opacity: 0.92 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'opacity',
        }
      );

      // Subtle architectural parallax on hero image
      gsap.to('[data-hero-image]', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-hero-frame]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scroll-triggered hairline rule draw-ins
      gsap.utils.toArray<HTMLElement>('[data-gsap-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rule,
              start: 'top 92%',
              once: true,
            },
            clearProps: 'transform',
          }
        );
      });

      // Scroll-triggered editorial sections
      gsap.utils.toArray<HTMLElement>('[data-gsap-section]').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
            clearProps: 'transform,opacity',
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Animate gallery cards smoothly whenever the division filter changes
  useLayoutEffect(() => {
    if (reducedMotion || !galleryGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gsap="card"]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, galleryGridRef);

    return () => ctx.revert();
  }, [division, reducedMotion]);

  const handleDivisionStripSelect = (divId: DivisionFilter) => {
    onDivisionChange(divId);
    onScrollToGallery();
  };

  return (
    <div ref={pageRef} className="bg-white">
      {/* SECTION 1: Storefront Architectural Hero */}
      <section aria-labelledby="hero-heading" className="border-b border-[#E5DCD4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p
                  data-hero-reveal
                  className="text-xs font-medium tracking-wide text-[#521E15]"
                >
                  Colombo 07 &amp; Moratuwa, Sri Lanka
                </p>

                <h1
                  id="hero-heading"
                  data-hero-reveal
                  className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-tight text-[#1C1310] heading-balance"
                >
                  Mahogany Craft, Restful Sleep &amp; Workshop Precision
                </h1>

                <p
                  data-hero-reveal
                  className="mt-6 text-base leading-relaxed text-[#56463F] max-w-lg"
                >
                  Kadalla brings together solid Sri Lankan mahogany furniture, pure Ceylon natural
                  latex mattresses, and balanced brushless power tools in one calm architectural
                  showroom.
                </p>

                <div
                  data-hero-reveal
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={onScrollToGallery}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore Showroom Gallery</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-1.5 min-h-[46px] px-3 py-3 text-sm font-medium text-[#3A150F] hover:text-[#521E15] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Visit Colombo Showroom</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                data-hero-reveal
                className="mt-10 pt-6 border-t border-[#E5DCD4] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#56463F]"
              >
                <span className="whitespace-nowrap">Kiln-Dried Mahogany</span>
                <span aria-hidden="true" className="text-[#9D4C36]">·</span>
                <span className="whitespace-nowrap">100% Ceylon Latex</span>
                <span aria-hidden="true" className="text-[#9D4C36]">·</span>
                <span className="whitespace-nowrap">230V Workshop Tools</span>
              </div>
            </div>

            {/* Hero 16:9 Architectural Photograph */}
            <div
              data-hero-frame
              className="lg:col-span-7 relative overflow-hidden rounded-sm border border-[#E5DCD4] bg-[#F5F0EB] aspect-[16/10] lg:aspect-auto lg:min-h-[470px]"
            >
              <img
                data-hero-image
                src={HERO_IMAGE_URL}
                alt="Sunlit Sri Lankan tropical modernist living room featuring a solid dark mahogany dining table and woven rattan cane chairs against crisp white walls"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Full-Width 3-Division Architectural Quick-Jump Strip */}
          <div className="mt-10 pt-8 border-t border-[#E5DCD4]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {DIVISIONS.map((div) => {
                const isSelected = division === div.id;
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => handleDivisionStripSelect(div.id)}
                    className={`group text-left p-5 rounded-sm border transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF7F4] border-[#521E15]'
                        : 'bg-white border-[#E5DCD4] hover:border-[#873A29] hover:bg-[#FAF7F4]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#521E15] font-medium">
                        {div.index}. {div.label}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#56463F]">
                        {counts[div.id]} pieces
                      </span>
                    </div>
                    <p className="mt-2 font-display text-lg font-medium text-[#1C1310] group-hover:text-[#521E15] transition-colors">
                      {div.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Home Page Showroom Gallery View with Division Chooser */}
      <section
        id="home-gallery"
        aria-labelledby="home-gallery-heading"
        className="py-16 lg:py-24 bg-white"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#521E15]">
                Showroom Gallery View
              </p>
              <h2
                id="home-gallery-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#1C1310] heading-balance"
              >
                Curated Pieces Across Every Craft
              </h2>
            </div>

            <DivisionSelector
              value={division}
              onChange={onDivisionChange}
              counts={counts}
              showAll
              label="Filter home showroom gallery by division"
              idPrefix="home-gallery"
            />
          </div>

          <div
            data-gsap-rule
            className="mt-7 h-px w-full bg-[#E5DCD4]"
            aria-hidden="true"
          />

          {/* Active Division Context & Link to Full Categories */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#56463F]">
            <p aria-live="polite">
              Showing{' '}
              <span className="font-mono tabular-nums font-medium text-[#1C1310]">
                {visibleGalleryProducts.length}
              </span>{' '}
              featured items in{' '}
              <span className="font-medium text-[#1C1310]">{getDivisionLabel(division)}</span>.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('categories', division)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#521E15] hover:text-[#3A150F] underline underline-offset-4 cursor-pointer"
              >
                <span>Browse All in Categories</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery', division)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3D2F29] hover:text-[#1C1310] underline underline-offset-4 cursor-pointer"
              >
                <span>Full Gallery</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 3-Column Uniform Architectural Gallery Grid */}
          <div
            ref={galleryGridRef}
            role="tabpanel"
            aria-labelledby={`home-gallery-tab-${division}`}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {visibleGalleryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={onInspectProduct}
                onQuickAdd={onQuickAddProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Sri Lankan Craftsmanship, Textures & Proof */}
      <section
        aria-labelledby="craft-heading"
        data-gsap-section
        className="texture-linen-subtle border-t border-[#E5DCD4] py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 relative overflow-hidden rounded-sm border border-[#E5DCD4] bg-[#EFE8E1] aspect-[4/3] lg:aspect-auto">
              <img
                src={CRAFT_IMAGE_URL}
                alt="Master Sri Lankan joiner's workbench in Moratuwa showing hand-cut solid mahogany dovetail joinery, curled wood shavings, and a brass try-square"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#521E15]">
                  Moratuwa Timber &amp; Ceylon Material Integrity
                </p>
                <h2
                  id="craft-heading"
                  className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#1C1310] heading-balance"
                >
                  Built for Tropical Climates, Honored for Generations
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#3D2F29]">
                  Sri Lanka’s coastal humidity demands more than surface lacquer. Every Kadalla
                  mahogany board is kiln-seasoned to 11% moisture stability, joined by wedged
                  mortise-and-tenon craft, and finished in breathable matte hardwax oil.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#56463F]">
                  That same honesty extends to our single-origin Ceylon natural latex mattresses
                  and the 230V brushless power tools our own Moratuwa artisans rely on daily.
                </p>
              </div>

              {/* Claim-to-Proof Adjacent Quantitative Grid */}
              <div className="mt-8 pt-8 border-t border-[#DFD4CA] grid grid-cols-2 gap-6">
                <div>
                  <p className="font-display text-3xl font-medium text-[#521E15] tabular-nums">
                    38 Years
                  </p>
                  <p className="mt-1 text-xs text-[#56463F]">
                    Continuous Moratuwa timber joinery heritage
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-medium text-[#521E15] tabular-nums">
                    12–15 Yrs
                  </p>
                  <p className="mt-1 text-xs text-[#56463F]">
                    Structural guarantee on solid timber &amp; Ceylon latex
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-medium text-[#521E15] tabular-nums">
                    25 Districts
                  </p>
                  <p className="mt-1 text-xs text-[#56463F]">
                    White-glove delivery and room setup islandwide
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-medium text-[#521E15] tabular-nums">
                    100% Pure
                  </p>
                  <p className="mt-1 text-xs text-[#56463F]">
                    No MDF veneers, synthetic fillers, or uncertified voltage
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#521E15] border border-[#521E15] hover:bg-[#521E15] hover:text-white rounded-sm transition-colors cursor-pointer"
                >
                  <span>Read the Kadalla Story</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
