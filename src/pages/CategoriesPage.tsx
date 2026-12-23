import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw, Search, X } from 'lucide-react';
import { DIVISIONS, PRODUCTS } from '../data/catalog';
import type { DivisionFilter, ProductItem, SortOption } from '../types/catalog';
import {
  filterProducts,
  getDivisionCounts,
  getDivisionLabel,
  getSubcategoriesForDivision,
} from '../utils/catalog';
import { DivisionSelector } from '../components/DivisionSelector';
import { ProductCard } from '../components/ProductCard';

interface CategoriesPageProps {
  division: DivisionFilter;
  onDivisionChange: (next: DivisionFilter) => void;
  onInspectProduct: (product: ProductItem) => void;
  onQuickAddProduct: (product: ProductItem) => void;
  reducedMotion: boolean;
}

export function CategoriesPage({
  division,
  onDivisionChange,
  onInspectProduct,
  onQuickAddProduct,
  reducedMotion,
}: CategoriesPageProps) {
  const [subcategory, setSubcategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const gridRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => getDivisionCounts(PRODUCTS), []);
  const subcategories = useMemo(
    () => getSubcategoriesForDivision(PRODUCTS, division),
    [division]
  );

  // Reset subcategory when switching division if no longer applicable
  useEffect(() => {
    if (!subcategories.includes(subcategory)) {
      setSubcategory('All');
    }
  }, [subcategories, subcategory]);

  const activeDivisionMeta = useMemo(
    () => DIVISIONS.find((d) => d.id === division) ?? null,
    [division]
  );

  const results = useMemo(
    () => filterProducts(PRODUCTS, { division, subcategory, query, sort }),
    [division, subcategory, query, sort]
  );

  useLayoutEffect(() => {
    if (reducedMotion || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gsap="card"]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [division, subcategory, query, sort, reducedMotion]);

  const handleReset = () => {
    onDivisionChange('all');
    setSubcategory('All');
    setQuery('');
    setSort('featured');
  };

  return (
    <div className="bg-white">
      {/* Page Header Band */}
      <section
        aria-labelledby="categories-heading"
        className="texture-linen-subtle border-b border-[#E5DCD4] py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#521E15]">
                Kadalla Showroom Catalog
              </p>
              <h1
                id="categories-heading"
                className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#1C1310] heading-balance"
              >
                {activeDivisionMeta ? activeDivisionMeta.label : 'All Divisions'}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#56463F]">
                {activeDivisionMeta
                  ? activeDivisionMeta.description
                  : 'Switch effortlessly between solid Sri Lankan mahogany furniture, natural Ceylon latex mattresses, and 230V workshop power tools.'}
              </p>
            </div>

            <DivisionSelector
              value={division}
              onChange={onDivisionChange}
              counts={counts}
              showAll
              label="Choose Kadalla product division"
              idPrefix="categories"
            />
          </div>
        </div>
      </section>

      {/* Filter Controls & Product Grid */}
      <section aria-label="Catalog filters and items" className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Subcategory Tabs + Search + Sort Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5DCD4]">
            <div
              role="group"
              aria-label="Filter by subcategory"
              className="flex flex-wrap items-center gap-2"
            >
              {subcategories.map((sub) => {
                const active = subcategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSubcategory(sub)}
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#3A150F] text-white border-[#3A150F]'
                        : 'bg-white text-[#3D2F29] border-[#D8CDC3] hover:border-[#521E15] hover:text-[#1C1310]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Accessible Search Input */}
              <div className="relative min-w-[230px]">
                <label htmlFor="catalog-search-input" className="sr-only">
                  Search furniture, mattresses, or power tools
                </label>
                <Search
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#56463F]"
                />
                <input
                  id="catalog-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search timber, latex, 18V..."
                  className="w-full min-h-[40px] pl-9 pr-9 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] placeholder:text-[#78665E] focus:border-[#521E15]"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 text-[#56463F] hover:text-[#1C1310] cursor-pointer"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Sort Control */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor="catalog-sort-select"
                  className="text-xs font-medium text-[#56463F] whitespace-nowrap"
                >
                  Sort by
                </label>
                <select
                  id="catalog-sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Live Status Count */}
          <div className="mt-5 flex items-center justify-between text-xs text-[#56463F]">
            <p aria-live="polite">
              Showing{' '}
              <span className="font-mono tabular-nums font-semibold text-[#1C1310]">
                {results.length}
              </span>{' '}
              {results.length === 1 ? 'item' : 'items'} in{' '}
              <span className="font-medium text-[#1C1310]">{getDivisionLabel(division)}</span>
              {subcategory !== 'All' ? ` · ${subcategory}` : ''}
              {query.trim() ? ` matching “${query.trim()}”` : ''}
            </p>
            {(division !== 'all' || subcategory !== 'All' || query.trim() !== '') && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#521E15] hover:underline underline-offset-4 cursor-pointer"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Product Grid or Accessible Empty State */}
          {results.length === 0 ? (
            <div className="mt-10 py-16 px-6 text-center bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm">
              <h2 className="font-display text-2xl font-medium text-[#1C1310]">
                No matching pieces found
              </h2>
              <p className="mt-2 text-sm text-[#56463F] max-w-md mx-auto">
                Try clearing your search term or switching to another Kadalla division to inspect
                all furniture, mattresses, and power tools.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              role="tabpanel"
              aria-labelledby={`categories-tab-${division}`}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={onInspectProduct}
                  onQuickAdd={onQuickAddProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
