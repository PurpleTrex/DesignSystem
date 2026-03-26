import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Skeleton.module.css';

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement>, Testable {
  /** Width of the skeleton. @default '100%' */
  width?: string | number;
  /** Height of the skeleton. */
  height?: string | number;
  /** Circular skeleton (for avatars). */
  circle?: boolean;
  /** Number of lines to render (text skeleton mode). */
  lines?: number;
}

export function Skeleton({ width, height, circle = false, lines, className, testId: tid, style, ...rest }: SkeletonProps) {
  if (lines && lines > 1) {
    return (
      <span className={styles.lines} data-testid={testId(tid)}>
        {Array.from({ length: lines }).map((_, i) => (
          <span
            key={i}
            className={clsx(styles.skeleton, className)}
            style={{ width: i === lines - 1 ? '70%' : '100%', height: height ?? '1em', ...style }}
            data-testid={testId(tid, `line-${i}`)}
            aria-hidden="true"
          />
        ))}
      </span>
    );
  }

  return (
    <span
      className={clsx(styles.skeleton, circle && styles.circle, className)}
      style={{
        width: width ?? (circle ? height : '100%'),
        height: height ?? (circle ? width : '1em'),
        borderRadius: circle ? '50%' : undefined,
        ...style,
      }}
      data-testid={testId(tid)}
      aria-hidden="true"
      {...rest}
    />
  );
}

/* Spinner component */
export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends Testable {
  size?: SpinnerSize;
  label?: string;
}

export function Spinner({ size = 'md', label = 'Loading...', testId: tid }: SpinnerProps) {
  return (
    <span
      className={clsx(styles.spinner, styles[`spinner-${size}`])}
      role="status"
      aria-label={label}
      data-testid={testId(tid)}
    >
      <span className={styles.spinnerRing} aria-hidden="true" data-testid={testId(tid, 'ring')} />
    </span>
  );
}

/* Progress Bar */
export interface ProgressProps extends Testable {
  value: number;
  max?: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'success' | 'error' | 'warning';
  showValue?: boolean;
  animated?: boolean;
}

export function Progress({ value, max = 100, label, size = 'md', variant = 'default', showValue = false, animated = false, testId: tid }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={styles.progressWrapper} data-testid={testId(tid)}>
      {(label || showValue) && (
        <div className={styles.progressHeader}>
          {label && <span className={styles.progressLabel} data-testid={testId(tid, 'label')}>{label}</span>}
          {showValue && <span className={styles.progressValue} data-testid={testId(tid, 'value')}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        className={clsx(styles.progressTrack, styles[`progress-${size}`])}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        data-testid={testId(tid, 'track')}
      >
        <span
          className={clsx(styles.progressFill, styles[`progress-variant-${variant}`], animated && styles.progressAnimated)}
          style={{ width: `${pct}%` }}
          data-testid={testId(tid, 'fill')}
        />
      </div>
    </div>
  );
}
