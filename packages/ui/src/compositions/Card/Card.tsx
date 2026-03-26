import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Card.module.css';

export type CardVariant = 'default' | 'outlined' | 'elevated' | 'ghost';

// Omit React's drag/animation event handlers that framer-motion overrides with incompatible signatures
type CardHTMLProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'
>;

export interface CardProps extends CardHTMLProps, Testable {
  variant?: CardVariant;
  /** Makes the card interactive (hover + click animations). */
  interactive?: boolean;
  /** Renders a top media area (image, banner). */
  media?: React.ReactNode;
  /** Card header slot — title, subtitle, avatar etc. */
  header?: React.ReactNode;
  /** Card footer slot — typically actions. */
  footer?: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  selected?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      interactive = false,
      media,
      header,
      footer,
      padding = 'md',
      selected = false,
      children,
      className,
      testId: tid,
      onClick,
      ...rest
    },
    ref
  ) => {
    const Comp = interactive ? motion.div : 'div';
    const motionProps = interactive
      ? {
          whileHover: { y: -2, boxShadow: 'var(--shadow-lg)' },
          whileTap: { scale: 0.99 },
          transition: { type: 'spring', stiffness: 400, damping: 30 },
        }
      : {};

    return (
      <Comp
        ref={ref as React.Ref<HTMLDivElement>}
        className={clsx(
          styles.card,
          styles[`variant-${variant}`],
          interactive && styles.interactive,
          selected && styles.selected,
          className
        )}
        onClick={onClick}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        data-testid={testId(tid)}
        {...(motionProps as Record<string, unknown>)}
        {...rest}
      >
        {media && (
          <div className={styles.media} data-testid={testId(tid, 'media')}>
            {media}
          </div>
        )}

        {header && (
          <div className={clsx(styles.header, styles[`pad-${padding}`])} data-testid={testId(tid, 'header')}>
            {header}
          </div>
        )}

        {children && (
          <div className={clsx(styles.body, styles[`pad-${padding}`])} data-testid={testId(tid, 'body')}>
            {children}
          </div>
        )}

        {footer && (
          <div className={clsx(styles.footer, styles[`pad-${padding}`])} data-testid={testId(tid, 'footer')}>
            {footer}
          </div>
        )}
      </Comp>
    );
  }
);

Card.displayName = 'Card';
