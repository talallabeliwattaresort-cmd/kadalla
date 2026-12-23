import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, FREE_DELIVERY_THRESHOLD_LKR, STANDARD_DELIVERY_FEE_LKR } from '../data/catalog';
import {
  calculateQuoteSummary,
  filterProducts,
  formatLKR,
  getDivisionCounts,
  getSubcategoriesForDivision,
  hasValidationErrors,
  validateInquiryForm,
} from './catalog';

test('formatLKR formats Sri Lankan rupee amounts with commas and currency code', () => {
  assert.equal(formatLKR(148500), 'LKR 148,500');
  assert.equal(formatLKR(0), 'LKR 0');
});

test('getDivisionCounts accurately counts all three divisions', () => {
  const counts = getDivisionCounts(PRODUCTS);
  assert.equal(counts.furniture, 4);
  assert.equal(counts.mattresses, 4);
  assert.equal(counts.powertools, 4);
  assert.equal(counts.all, 12);
});

test('filterProducts filters by division, subcategory, search query, and sort order', () => {
  const mattresses = filterProducts(PRODUCTS, { division: 'mattresses' });
  assert.equal(mattresses.length, 4);
  assert.ok(mattresses.every((p) => p.division === 'mattresses'));

  const latexSearch = filterProducts(PRODUCTS, {
    division: 'all',
    query: 'latex',
  });
  assert.ok(latexSearch.length >= 2);
  assert.ok(latexSearch.some((p) => p.id === 'ceylon-organic-latex-mattress'));

  const priceAsc = filterProducts(PRODUCTS, {
    division: 'powertools',
    sort: 'price-asc',
  });
  for (let i = 1; i < priceAsc.length; i++) {
    assert.ok(priceAsc[i - 1].priceLkr <= priceAsc[i].priceLkr);
  }

  const diningOnly = filterProducts(PRODUCTS, {
    division: 'furniture',
    subcategory: 'Dining',
  });
  assert.equal(diningOnly.length, 1);
  assert.equal(diningOnly[0].id, 'galle-dining-table');
});

test('getSubcategoriesForDivision returns All plus distinct subcategories for chosen division', () => {
  const powerSubs = getSubcategoriesForDivision(PRODUCTS, 'powertools');
  assert.equal(powerSubs[0], 'All');
  assert.ok(powerSubs.includes('Drills & Routers'));
  assert.ok(powerSubs.includes('Saws & Cutters'));
  assert.ok(!powerSubs.includes('Dining'));
});

test('calculateQuoteSummary computes subtotals, quantities, and free islandwide delivery threshold', () => {
  const empty = calculateQuoteSummary([]);
  assert.equal(empty.itemCount, 0);
  assert.equal(empty.totalLkr, 0);
  assert.equal(empty.deliveryFeeLkr, 0);

  const belowThreshold = calculateQuoteSummary([
    {
      productId: 'ceylon-orbital-sander',
      sku: 'KDL-PT-311',
      name: 'LankaFine Sander',
      division: 'powertools',
      variant: 'Corded 230V',
      unitPriceLkr: 38500,
      quantity: 2,
    },
  ]);
  assert.equal(belowThreshold.itemCount, 2);
  assert.equal(belowThreshold.subtotalLkr, 77000);
  assert.equal(belowThreshold.qualifiesForFreeDelivery, false);
  assert.equal(belowThreshold.deliveryFeeLkr, STANDARD_DELIVERY_FEE_LKR);
  assert.equal(belowThreshold.totalLkr, 77000 + STANDARD_DELIVERY_FEE_LKR);
  assert.equal(
    belowThreshold.amountToFreeDeliveryLkr,
    FREE_DELIVERY_THRESHOLD_LKR - 77000
  );

  const aboveThreshold = calculateQuoteSummary([
    {
      productId: 'ceylon-organic-latex-mattress',
      sku: 'KDL-MT-201',
      name: 'Ceylon Latex Mattress',
      division: 'mattresses',
      variant: 'King',
      unitPriceLkr: 198000,
      quantity: 1,
    },
  ]);
  assert.equal(aboveThreshold.qualifiesForFreeDelivery, true);
  assert.equal(aboveThreshold.deliveryFeeLkr, 0);
  assert.equal(aboveThreshold.totalLkr, 198000);
});

test('validateInquiryForm rejects empty/invalid inputs and accepts valid Sri Lankan inquiries', () => {
  const invalidErrors = validateInquiryForm({
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    district: '',
    divisionInterest: 'furniture',
    showroom: 'Colombo 07 Flagship',
    message: 'Hi',
  });
  assert.equal(hasValidationErrors(invalidErrors), true);
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.district);
  assert.ok(invalidErrors.message);

  const validErrors = validateInquiryForm({
    fullName: 'Nimali Perera',
    email: 'nimali.perera@example.lk',
    phone: '+94 77 412 8890',
    district: 'Colombo',
    divisionInterest: 'furniture',
    showroom: 'Colombo 07 Flagship',
    message: 'Interested in the Galle 8-seater dining table in satin mahogany finish.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});
