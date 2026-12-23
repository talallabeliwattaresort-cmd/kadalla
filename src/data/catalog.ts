import type { DivisionId, ProductItem } from '../types/catalog';

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_kadalla_mahogany_living_1797999332941.jpg';
export const CRAFT_IMAGE_URL =
  '/src/assets/images/craft_moratuwa_joinery_1797999337166.jpg';

export interface DivisionMeta {
  id: DivisionId;
  label: string;
  shortLabel: string;
  index: string;
  tagline: string;
  description: string;
}

export const DIVISIONS: DivisionMeta[] = [
  {
    id: 'furniture',
    label: 'Furniture',
    shortLabel: 'Furniture',
    index: '01',
    tagline: 'Solid Sri Lankan mahogany & hand-woven cane',
    description:
      'Architectural dining tables, verandah lounge chairs, and mortise-and-tenon cabinetry crafted by third-generation Moratuwa joiners from seasoned plantation mahogany.',
  },
  {
    id: 'mattresses',
    label: 'Mattresses',
    shortLabel: 'Mattresses',
    index: '02',
    tagline: 'Pure Ceylon natural latex & orthopedic support',
    description:
      'Breathable open-cell mattresses tapped from Sri Lankan rubber estates and engineered with zoned pocket springs for restful tropical nights.',
  },
  {
    id: 'powertools',
    label: 'Power Tools',
    shortLabel: 'Power Tools',
    index: '03',
    tagline: 'Workshop-grade precision & brushless performance',
    description:
      'Balanced brushless drills, plunge routers, miter saws, and sanders trusted by professional carpenters, architects, and discerning home workshops across the island.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'kandy-cane-lounge',
    sku: 'KDL-FN-101',
    name: 'Kandy Mahogany & Cane Lounge Chair',
    division: 'furniture',
    subcategory: 'Living & Lounge',
    priceLkr: 148500,
    summary: 'Hand-shaped kiln-dried Sri Lankan mahogany frame with breathable woven rattan backrest.',
    description:
      'Inspired by tropical modernist verandahs, the Kandy Lounge Chair pairs a deeply oiled solid mahogany frame with tensioned natural cane weaving and an unbleached Sri Lankan handloom linen cushion.',
    origin: 'Handcrafted in Moratuwa, Sri Lanka',
    availability: 'In Stock — Colombo',
    featured: true,
    gallerySpan: 'standard',
    imageUrl: '/src/assets/images/furniture_mahogany_lounge_1797999334068.jpg',
    imageAlt:
      'Handcrafted solid Sri Lankan mahogany lounge armchair with hand-woven cane backrest and off-white linen cushion on travertine floor',
    variants: ['Deep Satin Mahogany', 'Natural Smoked Teak Stain', 'Raw Beeswax Oil'],
    specs: [
      { label: 'Timber', value: 'Kiln-Dried Solid Mahogany (Swietenia)' },
      { label: 'Dimensions', value: '74 × 80 × 78 cm (W × D × H)' },
      { label: 'Weave', value: 'Hand-woven Grade-A Rattan Cane' },
      { label: 'Warranty', value: '12 Years Structural Joinery' },
    ],
  },
  {
    id: 'galle-dining-table',
    sku: 'KDL-FN-104',
    name: 'Galle Beveled Six-Seater Dining Table',
    division: 'furniture',
    subcategory: 'Dining',
    priceLkr: 365000,
    summary: 'Architectural full-stave solid mahogany tabletop with knife-edge bevel and tapered legs.',
    description:
      'Milled from single-plantation Sri Lankan mahogany planks matched for continuous ribbon grain, the Galle Dining Table settles effortlessly into sunlit white dining spaces with satin hand-rubbed protection.',
    origin: 'Handcrafted in Moratuwa, Sri Lanka',
    availability: 'Made to Order (14 Days)',
    featured: true,
    gallerySpan: 'wide',
    imageUrl: '/src/assets/images/furniture_mahogany_dining_1797999334677.jpg',
    imageAlt:
      'Architectural solid dark mahogany six-seater dining table with tapered legs and matching dining chairs in a sunlit white gallery room',
    variants: ['6-Seater (200 × 95 cm)', '8-Seater (240 × 100 cm)', '10-Seater (280 × 105 cm)'],
    specs: [
      { label: 'Timber Thickness', value: '38 mm Full-Stave Solid Mahogany' },
      { label: 'Finish', value: 'Matte VOC-Free Hardwax Oil' },
      { label: 'Joinery', value: 'Wedged Mortise & Tenon Apron' },
      { label: 'Warranty', value: '12 Years Structural Joinery' },
    ],
  },
  {
    id: 'bentota-living-suite',
    sku: 'KDL-FN-108',
    name: 'Bentota Tropical Verandah Living Suite',
    division: 'furniture',
    subcategory: 'Living & Lounge',
    priceLkr: 540000,
    summary: 'Curated solid slab mahogany dining and rattan lounge ensemble for open-plan Sri Lankan homes.',
    description:
      'Designed as a complete architectural anchor for tropical residences, pairing live-edge seasoned mahogany slab joinery with breathable cane seating that welcomes coastal cross-breezes.',
    origin: 'Moratuwa Master Workshop',
    availability: 'Made to Order (14 Days)',
    featured: true,
    gallerySpan: 'wide',
    imageUrl: '/src/assets/images/hero_kadalla_mahogany_living_1797999332941.jpg',
    imageAlt:
      'Sunlit Sri Lankan tropical modernist living room featuring solid dark mahogany dining table and woven cane armchairs against white plaster walls',
    variants: ['Complete 5-Piece Suite', 'Slab Dining Set Only', 'Lounge Pair + Coffee Table'],
    specs: [
      { label: 'Timber', value: 'Seasoned Plantation Mahogany & Cane' },
      { label: 'Room Footprint', value: 'Recommended 4.5 × 6.0 m' },
      { label: 'Upholstery', value: 'Removable Washed Raw Cotton' },
      { label: 'Delivery', value: 'White-Glove Islandwide Setup' },
    ],
  },
  {
    id: 'moratuwa-dovetail-sideboard',
    sku: 'KDL-FN-112',
    name: 'Moratuwa Dovetail Timber Sideboard',
    division: 'furniture',
    subcategory: 'Storage & Cabinetry',
    priceLkr: 245000,
    summary: 'Exposed hand-cut through-dovetail mahogany credenza with solid brass pulls and adjustable shelving.',
    description:
      'A tribute to Sri Lankan cabinetmaking discipline. Every corner is locked with precision hand-cut dovetails—no hidden staples or particleboard—finished in warm satin mahogany oil.',
    origin: 'Moratuwa Master Workshop',
    availability: 'In Stock — Colombo',
    featured: false,
    gallerySpan: 'standard',
    imageUrl: '/src/assets/images/craft_moratuwa_joinery_1797999337166.jpg',
    imageAlt:
      'Close-up of fine hand-cut Sri Lankan mahogany dovetail wood joinery with timber shavings and brass try-square in a sunlit Moratuwa workshop',
    variants: ['160 cm Three-Bay', '200 cm Four-Bay', 'Custom Architectural Width'],
    specs: [
      { label: 'Joinery', value: 'Hand-Cut Through Dovetails' },
      { label: 'Dimensions', value: '160 × 45 × 78 cm' },
      { label: 'Hardware', value: 'Unlacquered Brushed Brass Soft-Close' },
      { label: 'Warranty', value: '12 Years Structural Joinery' },
    ],
  },
  {
    id: 'ceylon-organic-latex-mattress',
    sku: 'KDL-MT-201',
    name: 'Ceylon 100% Natural Latex Mattress',
    division: 'mattresses',
    subcategory: 'Natural Latex',
    priceLkr: 198000,
    summary: 'Single-origin Sri Lankan Dunlop natural rubber latex with 7-zone pin-core tropical ventilation.',
    description:
      'Tapped sustainably from Kegalle and Sabaragamuwa estates, our flagship mattress offers buoyant zero-sink spinal alignment, natural hypoallergenic dust-mite resistance, and cool airflow tailored to Sri Lankan humidity.',
    origin: 'Latex Harvested & Molded in Sri Lanka',
    availability: 'In Stock — Colombo',
    featured: true,
    gallerySpan: 'wide',
    imageUrl: '/src/assets/images/mattress_ceylon_latex_1797999334755.jpg',
    imageAlt:
      'Luxury orthopedic natural Sri Lankan latex mattress with quilted organic unbleached cotton cover resting on a dark solid mahogany platform bed frame',
    variants: ['Queen (60 × 75 in)', 'King (72 × 75 in)', 'Super King (78 × 78 in)'],
    specs: [
      { label: 'Core Material', value: '100% Natural Ceylon Latex (85 kg/m³)' },
      { label: 'Profile Height', value: '24 cm (9.5 inches)' },
      { label: 'Firmness', value: 'Medium-Firm Orthopedic (7 / 10)' },
      { label: 'Trial & Warranty', value: '100-Night Comfort Guarantee · 15 Years' },
    ],
  },
  {
    id: 'nuwara-pocket-spring',
    sku: 'KDL-MT-205',
    name: 'Nuwara Zoned Pocket-Spring Mattress',
    division: 'mattresses',
    subcategory: 'Pocket Spring',
    priceLkr: 154000,
    summary: '1,200 individually wrapped high-carbon steel coils topped with breathable Ceylon latex.',
    description:
      'Engineered for zero partner motion transfer, the Nuwara mattress isolates every movement inside tempered micro-pockets while cradling shoulders and lumbar curves with a 4 cm natural latex comfort layer.',
    origin: 'Engineered in Colombo, Sri Lanka',
    availability: 'Showroom Ready',
    featured: true,
    gallerySpan: 'standard',
    plateKind: 'pocket-spring-cutaway',
    imageAlt:
      'Architectural cross-section elevation of the Nuwara 1,200-coil zoned pocket-spring mattress with natural Ceylon latex crown layer',
    variants: ['Queen (60 × 75 in)', 'King (72 × 75 in)', 'Single (36 × 75 in)'],
    specs: [
      { label: 'Coil Count', value: '1,200 Tempered Pocket Coils (King)' },
      { label: 'Comfort Crown', value: '4 cm Perforated Natural Latex' },
      { label: 'Firmness', value: 'Balanced Medium (6 / 10)' },
      { label: 'Warranty', value: '10 Years Sag-Free Guarantee' },
    ],
  },
  {
    id: 'sabaragamuwa-hybrid-ortho',
    sku: 'KDL-MT-209',
    name: 'Sabaragamuwa Orthopedic Hybrid Mattress',
    division: 'mattresses',
    subcategory: 'Hybrid Orthopedic',
    priceLkr: 176000,
    summary: 'High-density coconut coir posture base combined with cooling pin-core Ceylon latex.',
    description:
      'Blending Sri Lanka’s finest rubberized coir support foundation with resilient natural latex cushioning, this firm orthopedic mattress relieves lower-back pressure while staying naturally cool through coastal nights.',
    origin: 'Crafted in Sri Lanka',
    availability: 'In Stock — Colombo',
    featured: false,
    gallerySpan: 'standard',
    plateKind: 'hybrid-layers',
    imageAlt:
      'Technical multi-layer specification diagram of the Sabaragamuwa rubberized coconut coir and natural latex hybrid orthopedic mattress',
    variants: ['Queen (60 × 75 in)', 'King (72 × 75 in)', 'Double (48 × 75 in)'],
    specs: [
      { label: 'Support Core', value: 'Rubberized Ceylon Coconut Coir + Latex' },
      { label: 'Cover Fabric', value: 'Organic Unbleached Cotton Jacquard' },
      { label: 'Firmness', value: 'Firm Orthopedic (8.5 / 10)' },
      { label: 'Warranty', value: '12 Years Structural Warranty' },
    ],
  },
  {
    id: 'kegalle-cooling-topper',
    sku: 'KDL-MT-214',
    name: 'Kegalle 5 cm Natural Latex Topper',
    division: 'mattresses',
    subcategory: 'Toppers & Sleep Care',
    priceLkr: 64500,
    summary: 'Instant breathable Ceylon latex upgrade with removable washable bamboo-cotton zip cover.',
    description:
      'Revitalize any existing bed frame with five centimeters of pin-core natural latex that relieves pressure points on hips and shoulders without trapping tropical heat.',
    origin: 'Molded in Kegalle, Sri Lanka',
    availability: 'In Stock — Colombo',
    featured: false,
    gallerySpan: 'standard',
    plateKind: 'latex-topper-profile',
    imageAlt:
      'Architectural ventilation profile of the Kegalle 5 cm pin-core natural Ceylon latex mattress topper with organic zip cover',
    variants: ['Queen (60 × 75 in)', 'King (72 × 75 in)', 'Single (36 × 75 in)'],
    specs: [
      { label: 'Thickness', value: '5 cm Pin-Core Natural Latex' },
      { label: 'Cover', value: 'Removable Washable Bamboo-Cotton' },
      { label: 'Airflow', value: 'Open-Cell Vertical Pin Ventilation' },
      { label: 'Warranty', value: '5 Years Resilience Warranty' },
    ],
  },
  {
    id: 'arcus-brushless-drill-router-kit',
    sku: 'KDL-PT-301',
    name: 'Arcus 18V Brushless Drill & Palm Router Kit',
    division: 'powertools',
    subcategory: 'Drills & Routers',
    priceLkr: 89500,
    summary: 'High-torque 18V brushless drill driver paired with a variable-speed compact trim router and 5.0Ah battery.',
    description:
      'Curated directly from the benches of our Moratuwa workshop, the Arcus 18V duo combines 75 Nm hardwood driving torque with a featherweight brushless palm router for flawless edge profiling in mahogany and teak.',
    origin: 'Kadalla Workshop Certified · 230V SL Charger',
    availability: 'In Stock — Colombo',
    featured: true,
    gallerySpan: 'standard',
    imageUrl: '/src/assets/images/powertools_brushless_workshop_1797999336848.jpg',
    imageAlt:
      'Matte charcoal and brushed bronze 18V cordless brushless drill driver, compact precision palm router, and 5.0Ah battery pack on a dark mahogany workbench',
    variants: ['2-Tool Kit + 5.0Ah Battery', 'Drill Driver Solo Kit', 'Palm Router + Plunge Base'],
    specs: [
      { label: 'Motor & Voltage', value: '18V Brushless · 230V Type-G Charger' },
      { label: 'Max Torque', value: '75 Nm · 20+1 Clutch Positions' },
      { label: 'Router Speed', value: '10,000 – 30,000 RPM Soft-Start' },
      { label: 'Warranty', value: '3 Years Local Service & Spares' },
    ],
  },
  {
    id: 'moratuwa-compound-miter-saw',
    sku: 'KDL-PT-306',
    name: 'Kadalla Pro 255 mm Sliding Miter Saw',
    division: 'powertools',
    subcategory: 'Saws & Cutters',
    priceLkr: 132000,
    summary: 'Dual-bevel 1,800W precision miter saw with LED shadow cutline engineered for dense tropical hardwoods.',
    description:
      'Built for zero-deflection accuracy in dense mahogany, jak, and teak stock. Features a die-cast aluminum table, micro-adjustable miter detents, and dual dust extraction ports for clean studio joinery.',
    origin: '230V / 50Hz Sri Lanka Standard',
    availability: 'Showroom Ready',
    featured: true,
    gallerySpan: 'standard',
    plateKind: 'miter-saw-blueprint',
    imageAlt:
      'Technical elevation drawing of the Kadalla Pro 255 mm dual-bevel sliding compound miter saw for dense hardwood joinery',
    variants: ['Saw + 80T Fine Finish Blade', 'Saw + Folding Stand Bundle'],
    specs: [
      { label: 'Input Power', value: '1,800 W · 230V / 50Hz' },
      { label: 'Blade Diameter', value: '255 mm (10 in) 80T Carbide' },
      { label: 'Cut Capacity', value: '90 × 305 mm at 90°' },
      { label: 'Warranty', value: '3 Years Colombo Service Center' },
    ],
  },
  {
    id: 'ceylon-orbital-sander',
    sku: 'KDL-PT-311',
    name: 'LankaFine 125 mm Variable Orbital Sander',
    division: 'powertools',
    subcategory: 'Sanders & Finishing',
    priceLkr: 38500,
    summary: 'Low-vibration 350W brushless random orbital sander for swirl-free satin mahogany finishing.',
    description:
      'Designed for long hand-finishing sessions without wrist fatigue. The 2.5 mm micro-orbit delivers glass-smooth preparation prior to oil or lacquer sealing, backed by sealed dust-proof bearings.',
    origin: '230V / 50Hz Sri Lanka Standard',
    availability: 'In Stock — Colombo',
    featured: false,
    gallerySpan: 'standard',
    plateKind: 'orbital-sander-spec',
    imageAlt:
      'Precision technical profile of the LankaFine 125 mm brushless random orbital sander with micro-filtration dust canister',
    variants: ['Corded 230V Edition', '18V Cordless Bare Tool'],
    specs: [
      { label: 'Pad Size', value: '125 mm Hook & Loop (8-Hole)' },
      { label: 'Orbit Speed', value: '4,000 – 12,000 OPM (6-Stage)' },
      { label: 'Weight', value: '1.25 kg Balanced Ergonomic Grip' },
      { label: 'Warranty', value: '2 Years Local Replacement' },
    ],
  },
  {
    id: 'artisan-plunge-router',
    sku: 'KDL-PT-316',
    name: 'Artisan 1,400W Dual-Collet Plunge Router',
    division: 'powertools',
    subcategory: 'Drills & Routers',
    priceLkr: 74000,
    summary: 'Heavy-duty plunge router with 0.1 mm rack-and-pinion depth micro-adjuster and constant-speed electronics.',
    description:
      'Effortlessly cuts deep mortises, sliding dovetails, and architectural flutes in seasoned mahogany without bogging down under load. Includes 8 mm and 12 mm precision hardened collets.',
    origin: '230V / 50Hz Sri Lanka Standard',
    availability: 'In Stock — Colombo',
    featured: false,
    gallerySpan: 'standard',
    plateKind: 'plunge-router-spec',
    imageAlt:
      'Architectural engineering elevation of the Artisan 1,400W dual-collet plunge router with twin guide columns and depth turret',
    variants: ['Standard Kit (8 mm & 12 mm Collets)', 'Kit + Parallel Edge Guide Rail'],
    specs: [
      { label: 'Motor Power', value: '1,400 W Constant-Torque Electronic' },
      { label: 'Plunge Depth', value: '0 – 65 mm with 3-Stop Turret' },
      { label: 'Collets Included', value: '8 mm, 12 mm & 1/2 in Sleeve' },
      { label: 'Warranty', value: '3 Years Colombo Service Center' },
    ],
  },
];

export const SRI_LANKA_DISTRICTS = [
  'Colombo',
  'Gampaha',
  'Kalutara',
  'Kandy',
  'Galle',
  'Matara',
  'Kurunegala',
  'Negombo / Puttalam',
  'Nuwara Eliya',
  'Other District (Islandwide)',
];

export const FREE_DELIVERY_THRESHOLD_LKR = 150000;
export const STANDARD_DELIVERY_FEE_LKR = 4500;
