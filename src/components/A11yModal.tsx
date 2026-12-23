import { useEffect, useRef } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { A11yPreferences } from '../types/catalog';

interface A11yModalProps {
  open: boolean;
  prefs: A11yPreferences;
  onUpdate: <K extends keyof A11yPreferences>(key: K, value: A11yPreferences[K]) => void;
  onReset: () => void;
  onClose: () => void;
}

export function A11yModal({
  open,
  prefs,
  onUpdate,
  onReset,
  onClose,
}: A11yModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 20);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const controls: {
    key: keyof A11yPreferences;
    title: string;
    description: string;
  }[] = [
    {
      key: 'reducedMotion',
      title: 'Reduce Motion & Momentum Scroll',
      description:
        'Pauses Lenis momentum scrolling and GSAP entrance animations for immediate, calm page transitions.',
    },
    {
      key: 'highContrast',
      title: 'High Contrast Borders & Ink',
      description:
        'Increases border definitions and deepens mahogany ink contrast across every section for maximum legibility.',
    },
    {
      key: 'largeText',
      title: 'Larger Reading Scale',
      description:
        'Increases root typography size across navigation, product descriptions, and specifications by 12.5%.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1310]/60 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="a11y-modal-title"
        data-lenis-prevent
        className="w-full max-w-lg bg-white border border-[#E5DCD4] rounded-sm shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DCD4]">
          <div>
            <h2 id="a11y-modal-title" className="font-display text-2xl font-medium text-[#1C1310]">
              Accessibility Preferences
            </h2>
            <p className="mt-1 text-xs text-[#56463F]">
              Built to WCAG 2.1 AAA readability and full keyboard navigation standards.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close accessibility preferences"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#1C1310] hover:bg-[#F5F0EB] rounded-sm cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {controls.map((control) => {
            const active = prefs[control.key];
            return (
              <div
                key={control.key}
                className="flex items-start justify-between gap-4 p-4 bg-[#FAF7F4] border border-[#E5DCD4] rounded-sm"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1310]">{control.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#56463F]">
                    {control.description}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  aria-label={control.title}
                  onClick={() => onUpdate(control.key, !active)}
                  className={`shrink-0 min-h-[36px] min-w-[68px] px-3 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#521E15] text-white border-[#521E15]'
                      : 'bg-white text-[#1C1310] border-[#C9BCB0] hover:border-[#521E15]'
                  }`}
                >
                  {active ? 'On' : 'Off'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E5DCD4] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 text-xs font-medium text-[#56463F] hover:text-[#1C1310] cursor-pointer"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[#521E15] hover:bg-[#6E2B1E] rounded-sm transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
