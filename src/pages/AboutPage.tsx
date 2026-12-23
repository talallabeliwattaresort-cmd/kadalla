import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import {
  CRAFT_IMAGE_URL,
  DIVISIONS,
  HERO_IMAGE_URL,
  SRI_LANKA_DISTRICTS,
} from '../data/catalog';
import type {
  DivisionFilter,
  InquiryFormData,
  InquiryFormErrors,
  PageId,
} from '../types/catalog';
import {
  generateReferenceCode,
  hasValidationErrors,
  validateInquiryForm,
} from '../utils/catalog';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigate: (page: PageId, division?: DivisionFilter) => void;
  reducedMotion: boolean;
}

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  email: '',
  phone: '',
  district: 'Colombo',
  divisionInterest: 'all',
  showroom: 'Colombo 07 Flagship',
  message: '',
};

export function AboutPage({ onNavigate, reducedMotion }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useLayoutEffect(() => {
    if (reducedMotion || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-about-reveal]').forEach((block) => {
        gsap.fromTo(
          block,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 90%',
              once: true,
            },
            clearProps: 'transform,opacity',
          }
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleFieldChange = <K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof InquiryFormErrors];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(formData);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRef(generateReferenceCode('KDL-APT'));
  };

  return (
    <div ref={pageRef} className="bg-white">
      {/* Heritage Opening */}
      <section
        aria-labelledby="about-heading"
        className="texture-linen-subtle border-b border-[#E5DCD4] py-14 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wide text-[#521E15]">
                Founded in Moratuwa, 1988
              </p>
              <h1
                id="about-heading"
                className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#1C1310] heading-balance"
              >
                Honest Sri Lankan Materials, Quietly Perfected
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#3D2F29]">
                Kadalla began as a family timber joinery workshop along Galle Road in Moratuwa—the
                historic heart of Sri Lankan carpentry. Over nearly four decades, our devotion to
                enduring domestic craft naturally grew into three complementary divisions: solid
                mahogany furniture, pure Ceylon natural latex sleep systems, and the dependable
                workshop power tools behind fine woodwork.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#56463F]">
                Every showroom space is designed with calm white light, warm mahogany textures, and
                zero sales pressure so architects, families, and craftsmen can evaluate timber
                grain, mattress resilience, and tool balance at their own pace.
              </p>
            </div>

            <div className="lg:col-span-6 relative overflow-hidden rounded-sm border border-[#E5DCD4] aspect-[4/3] lg:aspect-auto">
              <img
                src={CRAFT_IMAGE_URL}
                alt="Hand-cut solid mahogany dovetail joinery and brass try-square on a Moratuwa master carpenter workbench"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Division Pillars */}
      <section
        aria-labelledby="pillars-heading"
        data-about-reveal
        className="py-16 lg:py-20 border-b border-[#E5DCD4]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#521E15]">
              Our Three Houses of Craft
            </p>
            <h2
              id="pillars-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#1C1310] heading-balance"
            >
              One Standard of Quality Across Every Division
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {DIVISIONS.map((div) => (
              <div
                key={div.id}
                className="p-6 sm:p-7 bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs text-[#521E15] font-medium">
                    {div.index}. {div.label}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#1C1310]">
                    {div.tagline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#56463F]">
                    {div.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('categories', div.id)}
                  className="mt-6 self-start text-sm font-medium text-[#521E15] hover:text-[#3A150F] underline underline-offset-4 cursor-pointer"
                >
                  View {div.label} Catalog
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sri Lanka Showrooms & Consultation Form */}
      <section
        aria-labelledby="showrooms-heading"
        data-about-reveal
        className="py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Showrooms & Atmosphere */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#521E15]">
                  Visit Kadalla in Sri Lanka
                </p>
                <h2
                  id="showrooms-heading"
                  className="mt-2 font-display text-3xl font-medium text-[#1C1310]"
                >
                  Showrooms &amp; Craft Studio
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#56463F]">
                  Step in to feel our hand-rubbed mahogany finishes, test natural Ceylon latex
                  firmness grades, or trial our 230V brushless workshop tools in person.
                </p>
              </div>

              <div className="space-y-5">
                <div className="p-5 bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm space-y-2">
                  <h3 className="font-display text-lg font-medium text-[#1C1310]">
                    Colombo 07 Flagship Gallery
                  </h3>
                  <p className="flex items-start gap-2.5 text-sm text-[#3D2F29]">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#521E15]" aria-hidden="true" />
                    <span>42 Horton Place, Cinnamon Gardens, Colombo 07</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm text-[#56463F]">
                    <Clock size={16} className="mt-0.5 shrink-0 text-[#521E15]" aria-hidden="true" />
                    <span>Monday – Sunday, 9:30 AM – 7:00 PM (Wheelchair Accessible)</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm font-mono text-[#3D2F29]">
                    <Phone size={15} className="mt-0.5 shrink-0 text-[#521E15]" aria-hidden="true" />
                    <span>+94 11 268 4410</span>
                  </p>
                </div>

                <div className="p-5 bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm space-y-2">
                  <h3 className="font-display text-lg font-medium text-[#1C1310]">
                    Moratuwa Joinery &amp; Tool Studio
                  </h3>
                  <p className="flex items-start gap-2.5 text-sm text-[#3D2F29]">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#521E15]" aria-hidden="true" />
                    <span>118 Galle Road, Rawathawatta, Moratuwa</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm text-[#56463F]">
                    <Clock size={16} className="mt-0.5 shrink-0 text-[#521E15]" aria-hidden="true" />
                    <span>Monday – Saturday, 9:00 AM – 6:30 PM</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm font-mono text-[#3D2F29]">
                    <Phone size={15} className="mt-0.5 shrink-0 text-[#521E15]" aria-hidden="true" />
                    <span>+94 11 264 9120</span>
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-sm border border-[#E5DCD4] aspect-[16/9]">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Kadalla Colombo architectural living space showcase with mahogany dining and cane seating"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Validated Private Consultation Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-9 bg-white border border-[#E5DCD4] rounded-sm">
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1C1310]">
                  Book a Showroom Consultation or Custom Quote
                </h2>
                <p className="mt-2 text-sm text-[#56463F]">
                  Planning bespoke mahogany dimensions, a hotel mattress order, or workshop tooling?
                  Share your requirements and our Colombo concierge will reply within one business
                  day.
                </p>

                {submittedRef ? (
                  <div
                    role="status"
                    className="mt-8 p-6 bg-[#FAF7F4] border border-[#521E15] rounded-sm"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={22}
                        className="text-[#521E15] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-xl font-medium text-[#1C1310]">
                          Consultation Request Received
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#521E15] font-medium">
                          Reference: {submittedRef}
                        </p>
                        <p className="mt-2 text-sm text-[#3D2F29] leading-relaxed">
                          Thank you, {formData.fullName}. We have logged your inquiry for{' '}
                          <span className="font-medium">{formData.showroom}</span> ({formData.district}) and
                          will reach out to <span className="font-medium">{formData.email}</span>.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRef(null);
                            setFormData(INITIAL_FORM);
                          }}
                          className="mt-4 min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm cursor-pointer"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-full-name"
                          className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                        >
                          Full Name <span className="text-[#521E15]">*</span>
                        </label>
                        <input
                          id="inquiry-full-name"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'err-full-name' : undefined}
                          placeholder="e.g. Dilshan Fernando"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                        />
                        {errors.fullName && (
                          <p id="err-full-name" role="alert" className="mt-1 text-xs text-[#8A1C14]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                        >
                          Email Address <span className="text-[#521E15]">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'err-email' : undefined}
                          placeholder="dilshan@example.lk"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                        />
                        {errors.email && (
                          <p id="err-email" role="alert" className="mt-1 text-xs text-[#8A1C14]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                        >
                          Phone Number <span className="text-[#521E15]">*</span>
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'err-phone' : undefined}
                          placeholder="+94 77 321 9080"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                        />
                        {errors.phone && (
                          <p id="err-phone" role="alert" className="mt-1 text-xs text-[#8A1C14]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-district"
                          className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                        >
                          District in Sri Lanka <span className="text-[#521E15]">*</span>
                        </label>
                        <select
                          id="inquiry-district"
                          value={formData.district}
                          onChange={(e) => handleFieldChange('district', e.target.value)}
                          aria-invalid={Boolean(errors.district)}
                          aria-describedby={errors.district ? 'err-district' : undefined}
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                        >
                          {SRI_LANKA_DISTRICTS.map((district) => (
                            <option key={district} value={district}>
                              {district}
                            </option>
                          ))}
                        </select>
                        {errors.district && (
                          <p id="err-district" role="alert" className="mt-1 text-xs text-[#8A1C14]">
                            {errors.district}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-division"
                          className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                        >
                          Division of Interest
                        </label>
                        <select
                          id="inquiry-division"
                          value={formData.divisionInterest}
                          onChange={(e) =>
                            handleFieldChange(
                              'divisionInterest',
                              e.target.value as DivisionFilter
                            )
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                        >
                          <option value="all">All Three Divisions</option>
                          <option value="furniture">Furniture</option>
                          <option value="mattresses">Mattresses</option>
                          <option value="powertools">Power Tools</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-showroom"
                          className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                        >
                          Preferred Showroom
                        </label>
                        <select
                          id="inquiry-showroom"
                          value={formData.showroom}
                          onChange={(e) =>
                            handleFieldChange(
                              'showroom',
                              e.target.value as InquiryFormData['showroom']
                            )
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                        >
                          <option value="Colombo 07 Flagship">Colombo 07 Flagship</option>
                          <option value="Moratuwa Craft Studio">Moratuwa Craft Studio</option>
                          <option value="Islandwide Delivery Quote">
                            Islandwide Delivery Quote
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-semibold text-[#1C1310] mb-1.5"
                      >
                        Project Details or Questions <span className="text-[#521E15]">*</span>
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'err-message' : undefined}
                        placeholder="Tell us about your dining room dimensions, mattress firmness preference, or workshop power tool needs..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CDC3] rounded-sm text-[#1C1310] focus:border-[#521E15]"
                      />
                      {errors.message && (
                        <p id="err-message" role="alert" className="mt-1 text-xs text-[#8A1C14]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="min-h-[46px] px-7 py-3 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
                    >
                      Send Consultation Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
