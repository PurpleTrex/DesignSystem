import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Pagination.module.css';

export interface PaginationProps extends Testable {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showEdges?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

function getRange(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function buildPages(page: number, total: number, siblings: number): (number | '...')[] {
  const totalShown = siblings * 2 + 5;
  if (total <= totalShown) return getRange(1, total);

  const leftSibling  = Math.max(page - siblings, 1);
  const rightSibling = Math.min(page + siblings, total);
  const showLeft  = leftSibling  > 2;
  const showRight = rightSibling < total - 1;

  if (!showLeft && showRight)  return [...getRange(1, 3 + siblings * 2), '...', total];
  if (showLeft  && !showRight) return [1, '...', ...getRange(total - (2 + siblings * 2), total)];
  return [1, '...', ...getRange(leftSibling, rightSibling), '...', total];
}

export function Pagination({ page, totalPages, onPageChange, siblingCount = 1, showEdges = true, size = 'md', testId: tid }: PaginationProps) {
  const pages = buildPages(page, totalPages, siblingCount);

  return (
    <nav aria-label="Pagination" data-testid={testId(tid)}>
      <ul className={styles.list}>
        {showEdges && (
          <li>
            <button
              className={clsx(styles.btn, styles[`size-${size}`], styles.edge)}
              onClick={() => onPageChange(1)}
              disabled={page === 1}
              aria-label="First page"
              data-testid={testId(tid, 'first')}
            >
              «
            </button>
          </li>
        )}
        <li>
          <button
            className={clsx(styles.btn, styles[`size-${size}`], styles.edge)}
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
            data-testid={testId(tid, 'prev')}
          >
            ‹
          </button>
        </li>

        {pages.map((p, i) =>
          p === '...' ? (
            <li key={`ellipsis-${i}`}>
              <span className={clsx(styles.btn, styles[`size-${size}`], styles.ellipsis)} aria-hidden="true" data-testid={testId(tid, `ellipsis-${i}`)}>…</span>
            </li>
          ) : (
            <li key={p}>
              <button
                className={clsx(styles.btn, styles[`size-${size}`], p === page && styles.active)}
                onClick={() => onPageChange(p)}
                aria-label={`Page ${p}`}
                aria-current={p === page ? 'page' : undefined}
                data-testid={testId(tid, `page-${p}`)}
              >
                {p}
              </button>
            </li>
          )
        )}

        <li>
          <button
            className={clsx(styles.btn, styles[`size-${size}`], styles.edge)}
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
            data-testid={testId(tid, 'next')}
          >
            ›
          </button>
        </li>
        {showEdges && (
          <li>
            <button
              className={clsx(styles.btn, styles[`size-${size}`], styles.edge)}
              onClick={() => onPageChange(totalPages)}
              disabled={page === totalPages}
              aria-label="Last page"
              data-testid={testId(tid, 'last')}
            >
              »
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}
