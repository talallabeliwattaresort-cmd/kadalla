import type { KeyboardEvent } from 'react';
import { useRef } from 'react';
import type { DivisionFilter } from '../types/catalog';

interface DivisionOption {
  id: DivisionFilter;
  label: string;
  count: number;
}

interface DivisionSelectorProps {
  value: DivisionFilter;
  onChange: (next: DivisionFilter) => void;
  counts: Record<DivisionFilter, number>;
  showAll?: boolean;
  label?: string;
  idPrefix: string;
}

export function DivisionSelector({
  value,
  onChange,
  counts,
  showAll = true,
  label = 'Filter by Kadalla division',
  idPrefix,
}: DivisionSelectorProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const options: DivisionOption[] = [
    ...(showAll
      ? [{ id: 'all' as DivisionFilter, label: 'All Collections', count: counts.all }]
      : []),
    { id: 'furniture', label: 'Furniture', count: counts.furniture },
    { id: 'mattresses', label: 'Mattresses', count: counts.mattresses },
    { id: 'powertools', label: 'Power Tools', count: counts.powertools },
  ];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = options.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      const target = options[nextIndex];
      onChange(target.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 bg-[#F5F0EB] border border-[#E5DCD4] rounded-sm shrink-0"
    >
      {options.map((option, index) => {
        const isSelected = value === option.id;
        return (
          <button
            key={option.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            id={`${idPrefix}-tab-${option.id}`}
            role="tab"
            type="button"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isSelected
                ? 'bg-[#521E15] text-white shadow-xs'
                : 'text-[#3D2F29] hover:text-[#1C1310] hover:bg-white/75'
            }`}
          >
            <span>{option.label}</span>
            <span
              className={`font-mono tabular-nums text-xs ${
                isSelected ? 'text-[#F4EBE6]' : 'text-[#56463F]'
              }`}
            >
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
