import React from 'react';
import { ChevronDownIcon } from '../icons';

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const buildRange = (
  current: number,
  total: number,
  maxNeighbors = 1,
): Array<number | 'gap'> => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const result: Array<number | 'gap'> = [];
  const left = Math.max(2, current - maxNeighbors);
  const right = Math.min(total - 1, current + maxNeighbors);

  result.push(1);
  if (left > 2) result.push('gap');
  for (let i = left; i <= right; i++) result.push(i);
  if (right < total - 1) result.push('gap');
  result.push(total);
  return result;
};

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChange,
}) => {
  if (totalPages <= 1) return null;

  const goTo = (next: number) => {
    if (next < 1 || next > totalPages || next === page) return;
    onChange(next);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const items = buildRange(page, totalPages);

  return (
    <nav
      aria-label="გვერდები"
      className="mt-6 flex items-center justify-center gap-1.5"
    >
      <button
        type="button"
        onClick={() => goTo(page - 1)}
        disabled={page <= 1}
        aria-label="წინა"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-[#3F4554] transition hover:bg-[#F7F8FB] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronDownIcon size={16} className="rotate-90" />
      </button>

      {items.map((item, index) =>
        item === 'gap' ? (
          <span
            key={`gap-${index}`}
            className="inline-flex h-9 w-7 items-center justify-center text-[13px] text-[#9AA0B2]"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => goTo(item)}
            aria-current={item === page ? 'page' : undefined}
            className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded-lg border px-2 text-[13px] font-medium transition ${
              item === page
                ? 'border-[#FD4100] bg-[#FD4100] text-white'
                : 'border-line bg-white text-[#3F4554] hover:bg-[#F7F8FB]'
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => goTo(page + 1)}
        disabled={page >= totalPages}
        aria-label="შემდეგი"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-[#3F4554] transition hover:bg-[#F7F8FB] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronDownIcon size={16} className="-rotate-90" />
      </button>
    </nav>
  );
};
