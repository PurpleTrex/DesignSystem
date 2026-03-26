import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Toggle.module.css';

export type ToggleSize = 'sm' | 'md' | 'lg';

export interface ToggleProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>,
    Testable {
  label?: string;
  helperText?: string;
  size?: ToggleSize;
  labelPosition?: 'left' | 'right';
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  (
    { label, helperText, size = 'md', labelPosition = 'right', testId: tid, id, disabled, className, ...rest },
    ref
  ) => {
    const toggleId = id ?? (label ? `toggle-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    return (
      <div className={clsx(styles.wrapper, disabled && styles.disabled)} data-testid={testId(tid)}>
        <div className={clsx(styles.row, labelPosition === 'left' && styles.labelLeft)}>
          {label && labelPosition === 'left' && (
            <label htmlFor={toggleId} className={styles.label} data-testid={testId(tid, 'label')}>
              {label}
            </label>
          )}
          <div className={clsx(styles.track, styles[`size-${size}`])} data-testid={testId(tid, 'track')}>
            <input
              ref={ref}
              type="checkbox"
              role="switch"
              id={toggleId}
              disabled={disabled}
              className={clsx(styles.input, className)}
              data-testid={testId(tid, 'input')}
              {...rest}
            />
            <span className={styles.thumb} aria-hidden="true" data-testid={testId(tid, 'thumb')} />
          </div>
          {label && labelPosition === 'right' && (
            <label htmlFor={toggleId} className={styles.label} data-testid={testId(tid, 'label')}>
              {label}
            </label>
          )}
        </div>
        {helperText && (
          <p className={styles.helperText} data-testid={testId(tid, 'helper')}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';
