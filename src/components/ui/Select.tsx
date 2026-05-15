import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDownIcon, CloseIcon } from '../icons';
import { SelectOption } from '../../types';

interface SelectProps {
  label?: string;
  value: string;
  options: SelectOption[];
  placeholder?: string;
  searchable?: boolean;
  clearable?: boolean;
  onChange: (value: string) => void;
  emptyLabel?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  value,
  options,
  placeholder = 'აირჩიე',
  searchable = true,
  clearable = true,
  onChange,
  emptyLabel = 'ვერ მოიძებნა',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selected = useMemo(
    () => options.find((option) => option.value === value),
    [options, value],
  );

  const filtered = useMemo(() => {
    if (!query) return options;
    const lower = query.toLocaleLowerCase('ka-GE');
    return options.filter((option) =>
      option.label.toLocaleLowerCase('ka-GE').includes(lower),
    );
  }, [options, query]);

  useEffect(() => {
    if (!isOpen) return;
    const handle = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handle);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handle);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    setQuery('');
  };

  const choose = (next: string) => {
    onChange(next);
    close();
  };

  return (
    <div ref={wrapperRef} className="relative">
      {label && <span className="field-label">{label}</span>}

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((open) => !open)}
        className={`field-input flex items-center justify-between text-left ${
          isOpen ? 'border-[#FF6B00] ring-2 ring-[#FFE3CC]' : ''
        }`}
      >
        <span
          className={`truncate ${selected ? 'text-[#1A1F2C]' : 'text-[#9AA0B2]'}`}
        >
          {selected ? selected.label : placeholder}
        </span>
        <span className="flex items-center gap-1">
          {clearable && value && (
            <span
              role="button"
              tabIndex={0}
              aria-label="გასუფთავება"
              onClick={(event) => {
                event.stopPropagation();
                onChange('');
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  event.stopPropagation();
                  onChange('');
                }
              }}
              className="text-[#9AA0B2] transition hover:text-[#3F4554]"
            >
              <CloseIcon size={14} />
            </span>
          )}
          <ChevronDownIcon
            size={16}
            className={`text-[#7A8093] transition ${isOpen ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-hidden rounded-lg border border-line bg-white shadow-pop"
        >
          {searchable && (
            <div className="border-b border-line p-2">
              <div className="relative">
                
                <input
                  autoFocus
                  type="text"
                  value={query}
                  placeholder="ძებნა"
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-8 w-full rounded-md border border-line bg-white px-2 text-[13px] outline-none focus:border-[#FF6B00]"
                />
              </div>
            </div>
          )}

          <ul className="max-h-44 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-[13px] text-[#9AA0B2]">{emptyLabel}</li>
            ) : (
              filtered.map((option) => {
                const isActive = option.value === value;
                return (
                  <li key={option.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => choose(option.value)}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-[13px] transition hover:bg-[#F7F8FB] ${
                        isActive ? 'bg-[#FFF4EC] text-[#B84B00]' : 'text-[#2A2F3D]'
                      }`}
                    >
                      <span className="truncate">{option.label}</span>
                      {isActive && (
                        <span className="text-[#FF6B00]" aria-hidden>
                          •
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
