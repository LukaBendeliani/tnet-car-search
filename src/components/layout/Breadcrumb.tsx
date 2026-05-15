import React from 'react';
import { ArrowRight } from '../icons';

interface Crumb {
  label: string;
  href?: string;
}

export const Breadcrumb: React.FC<{ items: Crumb[] }> = ({ items }) => (
  <nav aria-label="ნავიგაცია">
    <ol className="flex flex-wrap items-center gap-1 text-[12px] text-[#7A8093]">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <li key={item.label} className="flex items-center gap-1">
            {item.href && !isLast ? (
              <a
                href={item.href}
                className="text-[#7A8093] transition hover:text-[#FF6B00]"
              >
                {item.label}
              </a>
            ) : (
              <span
                className={isLast ? 'text-[#FD4100]' : 'text-[#6F7383]'}
                aria-current={isLast ? 'page' : undefined}
              >
                {item.label}
              </span>
            )}
            {!isLast && <span className="text-[#C0C5D4]"><ArrowRight /></span>}
          </li>
        );
      })}
    </ol>
  </nav>
);
