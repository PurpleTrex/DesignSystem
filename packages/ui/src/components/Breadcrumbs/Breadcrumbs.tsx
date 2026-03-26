import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Breadcrumbs.module.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps extends Testable {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
}

const DefaultSeparator = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Breadcrumbs({ items, separator, maxItems, testId: tid }: BreadcrumbsProps) {
  const sep = separator ?? <DefaultSeparator />;

  let displayItems = items;
  if (maxItems && items.length > maxItems) {
    displayItems = [
      items[0],
      { label: '...', href: undefined },
      ...items.slice(-(maxItems - 2)),
    ];
  }

  return (
    <nav aria-label="Breadcrumb" data-testid={testId(tid)}>
      <ol className={styles.list}>
        {displayItems.map((item, i) => {
          const isLast = i === displayItems.length - 1;
          return (
            <li key={i} className={styles.item} data-testid={testId(tid, `item-${i}`)}>
              {item.href ? (
                <a
                  href={item.href}
                  className={clsx(styles.link, isLast && styles.linkCurrent)}
                  aria-current={isLast ? 'page' : undefined}
                  data-testid={testId(tid, `link-${i}`)}
                >
                  {item.label}
                </a>
              ) : item.onClick ? (
                <button
                  type="button"
                  className={clsx(styles.link, isLast && styles.linkCurrent)}
                  onClick={item.onClick}
                  aria-current={isLast ? 'page' : undefined}
                  data-testid={testId(tid, `link-${i}`)}
                >
                  {item.label}
                </button>
              ) : (
                <span
                  className={clsx(styles.link, isLast && styles.linkCurrent)}
                  aria-current={isLast ? 'page' : undefined}
                  data-testid={testId(tid, `link-${i}`)}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className={styles.separator} aria-hidden="true" data-testid={testId(tid, `sep-${i}`)}>
                  {sep}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
