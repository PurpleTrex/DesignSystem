import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './EmptyState.module.css';

export interface EmptyStateProps extends Testable {
  /** SVG icon or illustration to display. */
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Adds a dashed border around the empty state (useful for drop zones). */
  bordered?: boolean;
}

export function EmptyState({ icon, title, description, action, secondaryAction, size = 'md', bordered = false, testId: tid }: EmptyStateProps) {
  return (
    <div
      className={clsx(styles.root, styles[`size-${size}`], bordered && styles.bordered)}
      data-testid={testId(tid)}
    >
      {icon && (
        <div className={styles.icon} aria-hidden="true" data-testid={testId(tid, 'icon')}>
          {icon}
        </div>
      )}
      <div className={styles.content}>
        <p className={styles.title} data-testid={testId(tid, 'title')}>{title}</p>
        {description && (
          <p className={styles.description} data-testid={testId(tid, 'description')}>{description}</p>
        )}
      </div>
      {(action || secondaryAction) && (
        <div className={styles.actions} data-testid={testId(tid, 'actions')}>
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}

/* Default icons for common empty state types */
export const EmptyStateIcons = {
  NoData: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="10" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 17h14M13 22h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="30" cy="30" r="7" fill="var(--color-bg-base)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M27.5 30h5M30 27.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  NoResults: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="1.5" />
      <path d="M26.5 26.5l7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 18h8M18 14v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  NoAccess: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="20" width="24" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 20v-6a7 7 0 0114 0v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="27" r="2" fill="currentColor" />
    </svg>
  ),
};
