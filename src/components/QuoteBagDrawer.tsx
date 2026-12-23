import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD_LKR, SRI_LANKA_DISTRICTS } from '../data/catalog';
import type { QuoteBagItem } from '../types/catalog';
import {
  calculateQuoteSummary,
  formatLKR,
  generateReferenceCode,
  getDivisionLabel,
} from '../utils/catalog';

interface QuoteBagDrawerProps {
  open: boolean;
  items: QuoteBagItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearBag: () => void;
}

export function QuoteBagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: QuoteBagDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'details' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerDistrict, setCustomerDistrict] = useState('Colombo');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'showroom'>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const summary = calculateQuoteSummary(items);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => closeRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    } else {
      if (checkoutStep === 'confirmed') {
        setCheckoutStep('bag');
      }
    }
  }, [open, checkoutStep]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleConfirmOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const digits = customerPhone.replace(/\D/g, '');
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digits.length < 9) {
      setFormError('Please enter a valid Sri Lankan contact number (at least 9 digits).');
      return;
    }
    setFormError('');
    setConfirmedTotal(summary.totalLkr);
    setConfirmedRef(generateReferenceCode('KDL'));
    onClearBag();
    setCheckoutStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1310]/55 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-bag-title"
        data-lenis-prevent
        className="w-full max-w-md h-full bg-white border-l border-[#E5DCD4] flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5DCD4] flex items-center justify-between">
          <div>
            <h2 id="quote-bag-title" className="font-display text-xl font-medium text-[#1C1310]">
              Showroom Quote Bag
            </h2>
            <p className="text-xs text-[#56463F] mt-0.5 font-mono tabular-nums">
              {summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close Quote Bag"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#1C1310] hover:bg-[#F5F0EB] rounded-sm transition-colors cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === 'confirmed' ? (
            <div className="py-8 text-center">
              <CheckCircle2
                size={40}
                className="mx-auto text-[#521E15]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-medium text-[#1C1310]">
                Reservation Confirmed
              </h3>
              <p className="mt-2 font-mono text-sm text-[#521E15] font-medium">
                Reference {confirmedRef}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#56463F]">
                Thank you, {customerName}. Our Colombo 07 showroom concierge will contact you on{' '}
                <span className="font-medium text-[#1C1310]">{customerPhone}</span> to confirm{' '}
                {paymentMethod === 'cod'
                  ? `Cash on Delivery to ${customerDistrict}`
                  : 'your private showroom inspection'}
                .
              </p>
              <div className="mt-6 p-4 bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm text-left text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#56463F]">Order Total</span>
                  <span className="font-mono tabular-nums font-medium text-[#1C1310]">
                    {formatLKR(confirmedTotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#56463F]">Fulfillment</span>
                  <span className="font-medium text-[#1C1310]">
                    {paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Showroom Reserve'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCheckoutStep('bag');
                  onClose();
                }}
                className="mt-6 w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
              >
                Return to Showroom
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl text-[#1C1310]">Your quote bag is empty</p>
              <p className="mt-2 text-sm text-[#56463F] leading-relaxed">
                Explore Kadalla’s Sri Lankan mahogany furniture, natural Ceylon latex mattresses,
                and precision power tools to assemble a showroom quote or delivery order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : checkoutStep === 'bag' ? (
            <div className="space-y-5">
              {/* Free Islandwide Delivery Progress */}
              <div className="p-3.5 bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm text-xs text-[#3D2F29]">
                {summary.qualifiesForFreeDelivery ? (
                  <p className="font-medium text-[#521E15]">
                    Complimentary white-glove islandwide delivery unlocked (orders over{' '}
                    {formatLKR(FREE_DELIVERY_THRESHOLD_LKR)}).
                  </p>
                ) : (
                  <p>
                    Add{' '}
                    <span className="font-mono tabular-nums font-medium text-[#521E15]">
                      {formatLKR(summary.amountToFreeDeliveryLkr)}
                    </span>{' '}
                    more for complimentary islandwide white-glove delivery.
                  </p>
                )}
              </div>

              <ul className="divide-y divide-[#E5DCD4]">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variant}`}
                    className="py-4 flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#56463F]">
                          {getDivisionLabel(item.division)} · <span className="font-mono">{item.sku}</span>
                        </p>
                        <h3 className="text-sm font-semibold text-[#1C1310] mt-0.5">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#56463F] mt-0.5">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variant)}
                        aria-label={`Remove ${item.name} (${item.variant})`}
                        className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] text-[#56463F] hover:text-[#521E15] hover:bg-[#F5F0EB] rounded-sm transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center border border-[#D8CDC3] rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variant, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] text-[#1C1310] hover:bg-[#F5F0EB] cursor-pointer"
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono tabular-nums text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variant, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] text-[#1C1310] hover:bg-[#F5F0EB] cursor-pointer"
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-mono tabular-nums text-sm font-medium text-[#1C1310]">
                        {formatLKR(item.unitPriceLkr * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="cod-reservation-form" onSubmit={handleConfirmOrder} noValidate className="space-y-4">
              <p className="text-xs text-[#56463F] leading-relaxed">
                Complete your details to reserve these pieces for Cash on Delivery across Sri Lanka
                or private inspection at our Colombo 07 flagship.
              </p>

              {formError && (
                <div
                  role="alert"
                  className="p-3 bg-[#F4EBE6] border border-[#521E15] text-xs font-medium text-[#521E15] rounded-sm"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="bag-customer-name"
                  className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="bag-customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ruwan Jayasinghe"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-customer-phone"
                  className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                >
                  Sri Lanka Mobile / Telephone
                </label>
                <input
                  id="bag-customer-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+94 77 123 4567"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-customer-district"
                  className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                >
                  Delivery District
                </label>
                <select
                  id="bag-customer-district"
                  value={customerDistrict}
                  onChange={(e) => setCustomerDistrict(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                >
                  {SRI_LANKA_DISTRICTS.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="text-xs font-semibold text-[#1C1310] mb-1.5">
                  Fulfillment Preference
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    aria-pressed={paymentMethod === 'cod'}
                    onClick={() => setPaymentMethod('cod')}
                    className={`min-h-[42px] px-3 py-2 text-xs font-medium border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#521E15] text-white border-[#521E15]'
                        : 'bg-white text-[#1C1310] border-[#D8CDC3]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    aria-pressed={paymentMethod === 'showroom'}
                    onClick={() => setPaymentMethod('showroom')}
                    className={`min-h-[42px] px-3 py-2 text-xs font-medium border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === 'showroom'
                        ? 'bg-[#521E15] text-white border-[#521E15]'
                        : 'bg-white text-[#1C1310] border-[#D8CDC3]'
                    }`}
                  >
                    Colombo Showroom
                  </button>
                </div>
              </fieldset>
            </form>
          )}
        </div>

        {/* Footer Totals & Action */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E5DCD4] bg-[#FAF7F4] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#56463F]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#1C1310]">
                  {formatLKR(summary.subtotalLkr)}
                </span>
              </div>
              <div className="flex justify-between text-[#56463F]">
                <span>Islandwide Delivery</span>
                <span className="font-mono tabular-nums text-[#1C1310]">
                  {summary.deliveryFeeLkr === 0 ? 'Complimentary' : formatLKR(summary.deliveryFeeLkr)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5DCD4] text-sm font-semibold text-[#1C1310]">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums text-[#521E15]">
                  {formatLKR(summary.totalLkr)}
                </span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('details')}
                className="w-full min-h-[46px] px-5 py-3 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
              >
                Proceed to Reservation &amp; COD
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="min-h-[46px] px-4 py-3 text-sm font-medium text-[#1C1310] bg-white border border-[#D8CDC3] hover:bg-[#F5F0EB] rounded-sm transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="cod-reservation-form"
                  className="flex-1 min-h-[46px] px-5 py-3 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
