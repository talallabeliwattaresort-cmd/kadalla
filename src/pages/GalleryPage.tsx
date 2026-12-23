import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Expand, LayoutGrid, Rows3, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { DivisionFilter, ProductItem } from '../types/catalog';
import {
  filterProducts,
  formatLKR,
  getDivisionCounts,
  getDivisionLabel,
} from '../utils/catalog';
import { DivisionSelector } from '../components/DivisionSelector';
import { ProductVisual } from '../components/ProductVisual';

interface GalleryPageProps {
  division: DivisionFilter;
  onDivisionChange: (next: DivisionFilter) => void;
  onInspectProduct: (product: ProductItem) => void;
  reducedMotion: boolean;
}

export function GalleryPage({
  division,
  onDivisionChange,
  onInspectProduct,
  reducedMotion,
}: GalleryPageProps) {
  const [layoutMode, setLayoutMode] = useState<'editorial' | 'grid'>('editorial');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const counts = useMemo(() => getDivisionCounts(PRODUCTS), []);
  const items = useMemo(
    () => filterProducts(PRODUCTS, { division, sort: 'featured' }),
    [division]
  );

  // Close lightbox if division filter changes
  useEffect(() => {
    setLightboxIndex(null);
  }, [division]);

  // GSAP gallery stagger entrance
  useLayoutEffect(() => {
    if (reducedMotion || !galleryRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gallery-tile]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, galleryRef);

    return () => ctx.revert();
  }, [division, layoutMode, reducedMotion]);

  // Lightbox keyboard navigation (Left / Right / Escape)
  useEffect(() => {
    if (lightboxIndex === null) return;
    const timer = window.setTimeout(() => lightboxCloseRef.current?.focus(), 20);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, items.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  return (
    <div className="bg-white">
      {/* Gallery Header */}
      <section
        aria-labelledby="gallery-page-heading"
        className="texture-linen-subtle border-b border-[#E5DCD4] py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#521E15]">
                Architectural Showroom Monograph
              </p>
              <h1
                id="gallery-page-heading"
                className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#1C1310] heading-balance"
              >
                The Kadalla Gallery
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#56463F]">
                Inspect grain, cane weave, organic latex profiles, and workshop hardware up close.
                Select any division below or open a plate in full-screen Lightbox view.
              </p>
            </div>

            <DivisionSelector
              value={division}
              onChange={onDivisionChange}
              counts={counts}
              showAll
              label="Filter gallery by division"
              idPrefix="gallery-page"
            />
          </div>
        </div>
      </section>

      {/* Toolbar & Gallery Canvas */}
      <section aria-label="Showroom visual plates" className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5DCD4]">
            <p aria-live="polite" className="text-sm text-[#56463F]">
              Viewing{' '}
              <span className="font-mono tabular-nums font-medium text-[#1C1310]">
                {items.length}
              </span>{' '}
              exhibition plates in{' '}
              <span className="font-medium text-[#1C1310]">
                {getDivisionLabel(division)}
              </span>
            </p>

            {/* Layout Mode Switcher */}
            <div
              role="group"
              aria-label="Gallery layout style"
              className="inline-flex items-center gap-1 p-1 bg-[#F5F0EB] border border-[#E5DCD4] rounded-sm"
            >
              <button
                type="button"
                aria-pressed={layoutMode === 'editorial'}
                onClick={() => setLayoutMode('editorial')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                  layoutMode === 'editorial'
                    ? 'bg-white text-[#521E15] shadow-xs'
                    : 'text-[#56463F] hover:text-[#1C1310]'
                }`}
              >
                <Rows3 size={14} aria-hidden="true" />
                <span>Editorial</span>
              </button>
              <button
                type="button"
                aria-pressed={layoutMode === 'grid'}
                onClick={() => setLayoutMode('grid')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                  layoutMode === 'grid'
                    ? 'bg-white text-[#521E15] shadow-xs'
                    : 'text-[#56463F] hover:text-[#1C1310]'
                }`}
              >
                <LayoutGrid size={14} aria-hidden="true" />
                <span>Uniform Grid</span>
              </button>
            </div>
          </div>

          {/* Gallery Items */}
          <div
            ref={galleryRef}
            role="tabpanel"
            aria-labelledby={`gallery-page-tab-${division}`}
            className={
              layoutMode === 'editorial'
                ? 'mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8'
                : 'mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
            }
          >
            {items.map((product, index) => {
              const pairIndex = Math.floor(index / 2);
              const isFirstInPair = index % 2 === 0;
              const isOrphanLast =
                items.length % 2 === 1 && index === items.length - 1;
              const isWideEditorial =
                layoutMode === 'editorial' &&
                (isOrphanLast ||
                  (pairIndex % 2 === 0 ? isFirstInPair : !isFirstInPair));

              const editorialSpanClass =
                layoutMode !== 'editorial'
                  ? ''
                  : isOrphanLast
                    ? 'md:col-span-12'
                    : isWideEditorial
                      ? 'md:col-span-7'
                      : 'md:col-span-5';

              return (
                <figure
                  key={product.id}
                  data-gallery-tile
                  className={`group flex flex-col bg-white border border-[#E5DCD4] rounded-sm overflow-hidden ${editorialSpanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Open ${product.name} in full-screen gallery lightbox`}
                    className={`relative block w-full overflow-hidden border-b border-[#E5DCD4] cursor-pointer ${
                      layoutMode === 'editorial'
                        ? 'aspect-[4/3] md:aspect-auto md:h-[360px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ProductVisual product={product} className="w-full h-full" />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-white/92 text-[#3A150F] border border-[#E5DCD4] rounded-sm opacity-90 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand size={15} />
                    </span>
                  </button>

                  <figcaption className="p-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#56463F]">
                        {getDivisionLabel(product.division)} · {product.subcategory} ·{' '}
                        <span className="font-mono">{product.sku}</span>
                      </p>
                      <h2 className="mt-1 font-display text-lg font-medium text-[#1C1310]">
                        {product.name}
                      </h2>
                      <p className="mt-1 text-xs text-[#56463F]">{product.origin}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="shrink-0 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#521E15] border border-[#D8CDC3] hover:border-[#521E15] hover:bg-[#FAF7F4] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Specs
                    </button>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accessible Full-Keyboard Lightbox Dialog */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1C1310]/85 backdrop-blur-xs"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption-title"
            data-lenis-prevent
            className="relative w-full max-w-5xl bg-white border border-[#E5DCD4] rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-[#E5DCD4] flex items-center justify-between gap-4">
              <p className="text-xs font-mono text-[#56463F]">
                Plate {lightboxIndex + 1} of {items.length} · {activeLightboxItem.sku}
              </p>
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] text-[#1C1310] hover:bg-[#F5F0EB] rounded-sm cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#FAF7F4] aspect-[16/10] max-h-[64vh] w-full">
              <ProductVisual
                product={activeLightboxItem}
                className="w-full h-full"
                priority
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous gallery plate"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] bg-white/95 text-[#1C1310] border border-[#E5DCD4] hover:bg-[#521E15] hover:text-white rounded-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                    aria-label="Next gallery plate"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] bg-white/95 text-[#1C1310] border border-[#E5DCD4] hover:bg-[#521E15] hover:text-white rounded-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border-t border-[#E5DCD4]">
              <div>
                <p className="text-xs text-[#56463F]">
                  {getDivisionLabel(activeLightboxItem.division)} ·{' '}
                  {activeLightboxItem.subcategory}
                </p>
                <h2
                  id="lightbox-caption-title"
                  className="mt-0.5 font-display text-xl font-medium text-[#1C1310]"
                >
                  {activeLightboxItem.name}
                </h2>
                <p className="mt-1 font-mono tabular-nums text-sm text-[#521E15]">
                  {formatLKR(activeLightboxItem.priceLkr)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = activeLightboxItem;
                  setLightboxIndex(null);
                  onInspectProduct(chosen);
                }}
                className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inspect Specifications &amp; Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
