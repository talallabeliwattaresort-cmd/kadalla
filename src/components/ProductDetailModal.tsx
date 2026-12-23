import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ProductItem } from '../types/catalog';
import { formatLKR, getDivisionLabel } from '../utils/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToBag: (product: ProductItem, variant: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [justAdded, setJustAdded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
      setJustAdded(false);
      // Move keyboard focus into dialog
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedVariant || product.variants[0] || 'Standard');
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1310]/60 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdp-dialog-title"
        data-lenis-prevent
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5DCD4] rounded-sm shadow-2xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center min-h-[44px] min-w-[44px] bg-white/95 text-[#1C1310] hover:bg-[#F5F0EB] border border-[#E5DCD4] rounded-sm transition-colors cursor-pointer"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Visual Column */}
          <div className="lg:col-span-6 bg-[#FAF7F4] border-b lg:border-b-0 lg:border-r border-[#E5DCD4] min-h-[280px] lg:min-h-[480px]">
            <ProductVisual product={product} className="w-full h-full" priority />
          </div>

          {/* Right Contiguous Purchase & Specification Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#56463F]">
              <span>{getDivisionLabel(product.division)}</span>
              <span aria-hidden="true">·</span>
              <span>{product.subcategory}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
            </div>

            <h2
              id="pdp-dialog-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#1C1310] heading-balance pr-10"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex items-baseline justify-between gap-4 pb-4 border-b border-[#E5DCD4]">
              <p className="font-mono tabular-nums text-xl font-medium text-[#521E15]">
                {formatLKR(product.priceLkr)}
              </p>
              <p className="text-xs font-medium text-[#3D2F29]">{product.availability}</p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#3D2F29]">
              {product.description}
            </p>

            {/* Variant Selector */}
            <fieldset className="mt-6">
              <legend className="text-xs font-semibold text-[#1C1310]">
                Finish / Configuration
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedVariant(variant)}
                      className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#521E15] text-white border-[#521E15]'
                          : 'bg-white text-[#1C1310] border-[#D8CDC3] hover:border-[#521E15]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Technical Specifications Table */}
            <dl className="mt-6 pt-5 border-t border-[#E5DCD4] space-y-2.5">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 text-xs"
                >
                  <dt className="text-[#56463F] shrink-0">{spec.label}</dt>
                  <dd className="text-right font-medium text-[#1C1310]">{spec.value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 text-xs">
                <dt className="text-[#56463F] shrink-0">Origin</dt>
                <dd className="text-right font-medium text-[#1C1310]">{product.origin}</dd>
              </div>
            </dl>

            {/* Primary CTA */}
            <div className="mt-8 pt-4 border-t border-[#E5DCD4] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Added to Quote Bag</span>
                  </>
                ) : (
                  <span>Add to Quote Bag</span>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 text-sm font-medium text-[#1C1310] bg-[#F5F0EB] hover:bg-[#EAE1D8] rounded-sm transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
