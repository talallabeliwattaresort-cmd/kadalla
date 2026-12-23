export type DivisionId = 'furniture' | 'mattresses' | 'powertools';
export type DivisionFilter = 'all' | DivisionId;
export type PageId = 'home' | 'categories' | 'gallery' | 'about';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export type TechnicalPlateKind =
  | 'sideboard-elevation'
  | 'pocket-spring-cutaway'
  | 'hybrid-layers'
  | 'latex-topper-profile'
  | 'miter-saw-blueprint'
  | 'orbital-sander-spec'
  | 'plunge-router-spec';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  division: DivisionId;
  subcategory: string;
  priceLkr: number;
  summary: string;
  description: string;
  origin: string;
  availability: 'In Stock — Colombo' | 'Made to Order (14 Days)' | 'Showroom Ready';
  featured: boolean;
  gallerySpan?: 'wide' | 'standard';
  imageUrl?: string;
  imageAlt: string;
  plateKind?: TechnicalPlateKind;
  variants: string[];
  specs: ProductSpec[];
}

export interface QuoteBagItem {
  productId: string;
  sku: string;
  name: string;
  division: DivisionId;
  variant: string;
  unitPriceLkr: number;
  quantity: number;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  district: string;
  divisionInterest: DivisionFilter;
  showroom: 'Colombo 07 Flagship' | 'Moratuwa Craft Studio' | 'Islandwide Delivery Quote';
  message: string;
}

export interface InquiryFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  district?: string;
  message?: string;
}

export interface A11yPreferences {
  reducedMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
}
