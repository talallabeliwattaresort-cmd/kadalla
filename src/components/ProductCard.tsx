import { ArrowUpRight, Plus } from 'lucide-react';
import type { ProductItem } from '../types/catalog';
import { formatLKR, getDivisionLabel } from '../utils/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: ProductItem;
  onInspect: (product: ProductItem) => void;
  onQuickAdd: (product: ProductItem) => void;
  aspectClass?: string;
}

export function ProductCard({
  product,
  onInspect,
  onQuickAdd,
  aspectClass = 'aspect-[4/3]',
}: ProductCardProps) {
  return (
    <article
      data-gsap="card"
      className="group flex flex-col bg-white border border-[#E5DCD4] rounded-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(36,13,9,0.07)]"
    >
      {/* Clickable visual anchor */}
      <button
        type="button"
        onClick={() => onInspect(product)}
        aria-label={`Inspect ${product.name}`}
        className={`block w-full ${aspectClass} overflow-hidden text-left border-b border-[#E5DCD4] cursor-pointer`}
      >
        <ProductVisual product={product} className="w-full h-full" />
      </button>

      {/* Uniform structured metadata body */}
      <div className="flex-1 flex flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#56463F]">
          <span>{getDivisionLabel(product.division)}</span>
          <span aria-hidden="true">·</span>
          <span>{product.subcategory}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-medium leading-snug text-[#1C1310] group-hover:text-[#521E15] transition-colors">
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="text-left hover:underline underline-offset-4 cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#56463F] line-clamp-2">
          {product.summary}
        </p>

        <div className="mt-auto pt-5 flex items-end justify-between gap-3 border-t border-[#F0E8E1]">
          <div>
            <p className="text-xs text-[#56463F]">{product.availability}</p>
            <p className="mt-0.5 font-mono tabular-nums text-[15px] font-medium text-[#1C1310]">
              {formatLKR(product.priceLkr)}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onInspect(product)}
              aria-label={`View specifications for ${product.name}`}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] text-[#3D2F29] hover:text-[#521E15] hover:bg-[#F5F0EB] rounded-sm transition-colors cursor-pointer"
            >
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              aria-label={`Add ${product.name} to Quote Bag`}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
