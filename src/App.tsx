/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { DivisionFilter, PageId, ProductItem, QuoteBagItem } from './types/catalog';
import { calculateQuoteSummary, getDivisionLabel } from './utils/catalog';
import { useA11yPreferences } from './hooks/useA11yPreferences';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteBagDrawer } from './components/QuoteBagDrawer';
import { A11yModal } from './components/A11yModal';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';

gsap.registerPlugin(ScrollTrigger);

const QUOTE_BAG_STORAGE_KEY = 'kadalla_quote_bag_v1';

function parseHashPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const clean = window.location.hash.replace('#', '').toLowerCase();
  if (clean === 'categories' || clean === 'gallery' || clean === 'about' || clean === 'home') {
    return clean;
  }
  return 'home';
}

function loadQuoteBag(): QuoteBagItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(QUOTE_BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuoteBagItem[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(parseHashPage);
  const [homeDivision, setHomeDivision] = useState<DivisionFilter>('all');
  const [categoriesDivision, setCategoriesDivision] = useState<DivisionFilter>('all');
  const [galleryDivision, setGalleryDivision] = useState<DivisionFilter>('all');

  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);
  const [quoteBagOpen, setQuoteBagOpen] = useState(false);
  const [a11yModalOpen, setA11yModalOpen] = useState(false);
  const [quoteBag, setQuoteBag] = useState<QuoteBagItem[]>(loadQuoteBag);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const mainRef = useRef<HTMLElement>(null);
  const { prefs, updatePref, resetPrefs } = useA11yPreferences();

  const overlayOpen = Boolean(inspectedProduct) || quoteBagOpen || a11yModalOpen;
  const { scrollToTop, scrollToElement } = useSmoothScroll(
    prefs.reducedMotion,
    overlayOpen
  );

  // Persist quote bag locally
  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_BAG_STORAGE_KEY, JSON.stringify(quoteBag));
    } catch {
      // Ignore storage errors
    }
  }, [quoteBag]);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // GSAP subtle page transition & ScrollTrigger refresh on page switch
  useLayoutEffect(() => {
    ScrollTrigger.refresh();
    if (prefs.reducedMotion || !mainRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0.92 },
        {
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      );
    }, mainRef);
    return () => ctx.revert();
  }, [activePage, prefs.reducedMotion]);

  const quoteSummary = useMemo(() => calculateQuoteSummary(quoteBag), [quoteBag]);

  const announce = useCallback((message: string) => {
    setLiveAnnouncement('');
    window.setTimeout(() => setLiveAnnouncement(message), 20);
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, division?: DivisionFilter) => {
      if (division) {
        if (page === 'categories') setCategoriesDivision(division);
        if (page === 'gallery') setGalleryDivision(division);
        if (page === 'home') setHomeDivision(division);
      }
      setActivePage(page);
      if (typeof window !== 'undefined' && window.location.hash !== `#${page}`) {
        window.history.pushState(null, '', `#${page}`);
      }
      scrollToTop(true);
      announce(`Navigated to ${page === 'about' ? 'About Us' : page} page.`);
    },
    [scrollToTop, announce]
  );

  const handleAddToBag = useCallback(
    (product: ProductItem, variant?: string) => {
      const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
      setQuoteBag((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.variant === chosenVariant
        );
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            sku: product.sku,
            name: product.name,
            division: product.division,
            variant: chosenVariant,
            unitPriceLkr: product.priceLkr,
            quantity: 1,
          },
        ];
      });
      announce(`Added ${product.name} (${chosenVariant}) to Quote Bag.`);
    },
    [announce]
  );

  const handleUpdateQuantity = useCallback(
    (productId: string, variant: string, delta: number) => {
      setQuoteBag((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.variant === variant
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveItem = useCallback((productId: string, variant: string) => {
    setQuoteBag((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      )
    );
  }, []);

  const handleClearBag = useCallback(() => {
    setQuoteBag([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1C1310]">
      {/* Polite Screen-Reader Live Announcer */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <Header
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        quoteBagCount={quoteSummary.itemCount}
        onOpenQuoteBag={() => setQuoteBagOpen(true)}
      />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {activePage === 'home' && (
          <HomePage
            division={homeDivision}
            onDivisionChange={(next) => {
              setHomeDivision(next);
              announce(`Home gallery filtered to ${getDivisionLabel(next)}.`);
            }}
            onNavigate={handleNavigate}
            onInspectProduct={setInspectedProduct}
            onQuickAddProduct={(product) => handleAddToBag(product)}
            onScrollToGallery={() => scrollToElement('home-gallery')}
            reducedMotion={prefs.reducedMotion}
          />
        )}

        {activePage === 'categories' && (
          <CategoriesPage
            division={categoriesDivision}
            onDivisionChange={(next) => {
              setCategoriesDivision(next);
              announce(`Categories filtered to ${getDivisionLabel(next)}.`);
            }}
            onInspectProduct={setInspectedProduct}
            onQuickAddProduct={(product) => handleAddToBag(product)}
            reducedMotion={prefs.reducedMotion}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryPage
            division={galleryDivision}
            onDivisionChange={(next) => {
              setGalleryDivision(next);
              announce(`Gallery filtered to ${getDivisionLabel(next)}.`);
            }}
            onInspectProduct={setInspectedProduct}
            reducedMotion={prefs.reducedMotion}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            reducedMotion={prefs.reducedMotion}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenA11y={() => setA11yModalOpen(true)}
      />

      {/* Interactive Accessible Modals & Drawers */}
      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <QuoteBagDrawer
        open={quoteBagOpen}
        items={quoteBag}
        onClose={() => setQuoteBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <A11yModal
        open={a11yModalOpen}
        prefs={prefs}
        onUpdate={updatePref}
        onReset={resetPrefs}
        onClose={() => setA11yModalOpen(false)}
      />
    </div>
  );
}
