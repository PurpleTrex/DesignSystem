import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Heading.module.css';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize  = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    Testable {
  /** Semantic heading level (h1–h6). @default 2 */
  level?: HeadingLevel;
  /**
   * Visual size — decoupled from semantic level so you can render an h1
   * that looks like a small label, or an h3 that looks like a hero title.
   * Defaults to a size that maps naturally from the level.
   */
  size?: HeadingSize;
  /** Muted color variant. */
  muted?: boolean;
  children: React.ReactNode;
}

const defaultSizeMap: Record<HeadingLevel, HeadingSize> = {
  1: '2xl',
  2: 'xl',
  3: 'lg',
  4: 'md',
  5: 'sm',
  6: 'xs',
};

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ level = 2, size, muted = false, children, className, testId: tid, ...rest }, ref) => {
    const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    const resolvedSize = size ?? defaultSizeMap[level];

    return (
      <Tag
        ref={ref}
        data-testid={testId(tid)}
        className={clsx(
          styles.heading,
          styles[`size-${resolvedSize}`],
          muted && styles.muted,
          className
        )}
        {...rest}
      >
        {children}
      </Tag>
    );
  }
);

Heading.displayName = 'Heading';
