import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link';
export type ButtonSize    = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'children'>,
    Testable {
  /** Visual style variant. @default 'primary' */
  variant?: ButtonVariant;
  /** Size variant. @default 'md' */
  size?: ButtonSize;
  /** Render as child element (Radix Slot pattern — useful for wrapping <a> tags). */
  asChild?: boolean;
  /** Shows a loading spinner and disables the button. */
  loading?: boolean;
  /** Renders an icon before the label. */
  iconLeft?: React.ReactNode;
  /** Renders an icon after the label. */
  iconRight?: React.ReactNode;
  /** Button label. */
  children?: React.ReactNode;
  /** Full width button. @default false */
  fullWidth?: boolean;
}

const tapAnimation = { scale: 0.97 };
const hoverAnimation = { scale: 1.02 };
const transition = { type: 'spring', stiffness: 500, damping: 30 };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      asChild = false,
      loading = false,
      iconLeft,
      iconRight,
      fullWidth = false,
      children,
      className,
      disabled,
      testId: tid,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    // Cast needed: Slot and motion.button have incompatible prop types (MotionStyle vs CSSProperties)
    const Comp = (asChild ? Slot : motion.button) as typeof motion.button;

    return (
      <Comp
        ref={ref}
        data-testid={testId(tid)}
        className={clsx(
          styles.button,
          styles[`variant-${variant}`],
          styles[`size-${size}`],
          fullWidth && styles.fullWidth,
          loading && styles.loading,
          className
        )}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        whileTap={!isDisabled ? tapAnimation : undefined}
        whileHover={!isDisabled ? hoverAnimation : undefined}
        transition={transition}
        {...rest}
      >
        {loading && (
          <span
            className={styles.spinner}
            data-testid={testId(tid, 'spinner')}
            aria-hidden="true"
          />
        )}
        {!loading && iconLeft && (
          <span
            className={styles.iconLeft}
            data-testid={testId(tid, 'icon-left')}
            aria-hidden="true"
          >
            {iconLeft}
          </span>
        )}
        <span
          className={styles.label}
          data-testid={testId(tid, 'label')}
        >
          {children}
        </span>
        {!loading && iconRight && (
          <span
            className={styles.iconRight}
            data-testid={testId(tid, 'icon-right')}
            aria-hidden="true"
          >
            {iconRight}
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';
