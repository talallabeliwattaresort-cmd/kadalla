import {
  FREE_DELIVERY_THRESHOLD_LKR,
  STANDARD_DELIVERY_FEE_LKR,
} from '../data/catalog';
import type {
  DivisionFilter,
  DivisionId,
  InquiryFormData,
  InquiryFormErrors,
  ProductItem,
  QuoteBagItem,
  SortOption,
} from '../types/catalog';

export function formatLKR(amount: number): string {
  const rounded = Math.round(amount);
  return `LKR ${rounded.toLocaleString('en-LK')}`;
}

export interface ProductFilterOptions {
  division: DivisionFilter;
  subcategory?: string;
  query?: string;
  sort?: SortOption;
}

export function filterProducts(
  products: ProductItem[],
  options: ProductFilterOptions
): ProductItem[] {
  const { division, subcategory = 'All', query = '', sort = 'featured' } = options;
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (division !== 'all' && item.division !== division) {
      return false;
    }
    if (subcategory !== 'All' && item.subcategory !== subcategory) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        item.name,
        item.sku,
        item.subcategory,
        item.division,
        item.summary,
        item.origin,
        ...item.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.priceLkr - b.priceLkr);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.priceLkr - a.priceLkr);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}

export function getSubcategoriesForDivision(
  products: ProductItem[],
  division: DivisionFilter
): string[] {
  const matching =
    division === 'all'
      ? products
      : products.filter((item) => item.division === division);
  const unique = Array.from(new Set(matching.map((item) => item.subcategory)));
  return ['All', ...unique];
}

export function getDivisionCounts(
  products: ProductItem[]
): Record<DivisionFilter, number> {
  const counts: Record<DivisionFilter, number> = {
    all: products.length,
    furniture: 0,
    mattresses: 0,
    powertools: 0,
  };
  for (const item of products) {
    counts[item.division] += 1;
  }
  return counts;
}

export function getDivisionLabel(division: DivisionId | DivisionFilter): string {
  switch (division) {
    case 'furniture':
      return 'Furniture';
    case 'mattresses':
      return 'Mattresses';
    case 'powertools':
      return 'Power Tools';
    default:
      return 'All Collections';
  }
}

export interface QuoteSummary {
  itemCount: number;
  subtotalLkr: number;
  deliveryFeeLkr: number;
  totalLkr: number;
  qualifiesForFreeDelivery: boolean;
  amountToFreeDeliveryLkr: number;
}

export function calculateQuoteSummary(items: QuoteBagItem[]): QuoteSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalLkr = items.reduce(
    (sum, item) => sum + item.unitPriceLkr * item.quantity,
    0
  );
  const qualifiesForFreeDelivery =
    subtotalLkr >= FREE_DELIVERY_THRESHOLD_LKR || subtotalLkr === 0;
  const deliveryFeeLkr =
    subtotalLkr === 0 || qualifiesForFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_LKR;
  const totalLkr = subtotalLkr + deliveryFeeLkr;
  const amountToFreeDeliveryLkr =
    subtotalLkr === 0
      ? FREE_DELIVERY_THRESHOLD_LKR
      : Math.max(0, FREE_DELIVERY_THRESHOLD_LKR - subtotalLkr);

  return {
    itemCount,
    subtotalLkr,
    deliveryFeeLkr,
    totalLkr,
    qualifiesForFreeDelivery,
    amountToFreeDeliveryLkr,
  };
}

export function validateInquiryForm(data: InquiryFormData): InquiryFormErrors {
  const errors: InquiryFormErrors = {};
  const name = data.fullName.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const message = data.message.trim();

  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 12) {
    errors.phone = 'Please enter a valid Sri Lankan phone number (9–12 digits).';
  }

  if (!data.district.trim()) {
    errors.district = 'Please select your district in Sri Lanka.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief note about the items or room you have in mind (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateReferenceCode(prefix = 'KDL'): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-2026-${num}`;
}
