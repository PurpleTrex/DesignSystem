import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Badge.module.css';

export type BadgeVariant = 'default' | 'success' | 'error' | 'warning' | 'accent' | 'outline';
export type BadgeSize    = 'sm' | 'md';

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    Testable {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Optional leading dot indicator. */
  dot?: boolean;
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', size = 'md', dot = false, children, className, testId: tid, ...rest }, ref) => (
    <span
      ref={ref}
      data-testid={testId(tid)}
      className={clsx(
        styles.badge,
        styles[`variant-${variant}`],
        styles[`size-${size}`],
        className
      )}
      {...rest}
    >
      {dot && (
        <span
          className={styles.dot}
          data-testid={testId(tid, 'dot')}
          aria-hidden="true"
        />
      )}
      <span data-testid={testId(tid, 'label')}>{children}</span>
    </span>
  )
);

Badge.displayName = 'Badge';
