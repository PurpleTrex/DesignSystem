import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Input.module.css';

export type InputType = 'text' | 'password' | 'email' | 'number' | 'search' | 'url' | 'tel';
export type InputSize = 'sm' | 'md' | 'lg';
export type InputState = 'default' | 'error' | 'success' | 'warning';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    Testable {
  /** Input type. @default 'text' */
  type?: InputType;
  /** Size variant. @default 'md' */
  size?: InputSize;
  /** Validation state. */
  state?: InputState;
  /** Label rendered above the input. */
  label?: string;
  /** Helper text rendered below the input. */
  helperText?: string;
  /** Error message — overrides helperText and sets state to 'error'. */
  errorMessage?: string;
  /** Icon or element rendered on the left. */
  leftAdornment?: React.ReactNode;
  /** Icon or element rendered on the right. */
  rightAdornment?: React.ReactNode;
  /** Makes the input take full width of its container. @default true */
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      size = 'md',
      state: stateProp,
      label,
      helperText,
      errorMessage,
      leftAdornment,
      rightAdornment,
      fullWidth = true,
      className,
      id,
      testId: tid,
      disabled,
      ...rest
    },
    ref
  ) => {
    const inputId = id ?? (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
    const helperId = inputId ? `${inputId}-helper` : undefined;
    const resolvedState = errorMessage ? 'error' : stateProp;

    return (
      <div
        className={clsx(styles.wrapper, fullWidth && styles.fullWidth)}
        data-testid={testId(tid)}
      >
        {label && (
          <label
            htmlFor={inputId}
            className={clsx(styles.label, disabled && styles.labelDisabled)}
            data-testid={testId(tid, 'label')}
          >
            {label}
          </label>
        )}

        <div className={clsx(styles.inputWrapper, styles[`size-${size}`], styles[`state-${resolvedState ?? 'default'}`], disabled && styles.disabled)}>
          {leftAdornment && (
            <span className={styles.adornmentLeft} data-testid={testId(tid, 'adornment-left')} aria-hidden="true">
              {leftAdornment}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            aria-describedby={helperId}
            aria-invalid={resolvedState === 'error'}
            className={clsx(
              styles.input,
              leftAdornment && styles.hasLeft,
              rightAdornment && styles.hasRight,
              className
            )}
            data-testid={testId(tid, 'field')}
            {...rest}
          />
          {rightAdornment && (
            <span className={styles.adornmentRight} data-testid={testId(tid, 'adornment-right')} aria-hidden="true">
              {rightAdornment}
            </span>
          )}
        </div>

        {(errorMessage || helperText) && (
          <p
            id={helperId}
            className={clsx(styles.helperText, resolvedState === 'error' && styles.helperError)}
            data-testid={testId(tid, 'helper')}
            role={resolvedState === 'error' ? 'alert' : undefined}
          >
            {errorMessage ?? helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/* ---- Textarea variant ---- */

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    Testable {
  state?: InputState;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  fullWidth?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      state: stateProp,
      label,
      helperText,
      errorMessage,
      fullWidth = true,
      resize = 'vertical',
      className,
      id,
      testId: tid,
      disabled,
      ...rest
    },
    ref
  ) => {
    const inputId = id ?? (label ? `textarea-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
    const helperId = inputId ? `${inputId}-helper` : undefined;
    const resolvedState = errorMessage ? 'error' : stateProp;

    return (
      <div
        className={clsx(styles.wrapper, fullWidth && styles.fullWidth)}
        data-testid={testId(tid)}
      >
        {label && (
          <label
            htmlFor={inputId}
            className={clsx(styles.label, disabled && styles.labelDisabled)}
            data-testid={testId(tid, 'label')}
          >
            {label}
          </label>
        )}
        <div className={clsx(styles.inputWrapper, styles['size-md'], styles[`state-${resolvedState ?? 'default'}`], disabled && styles.disabled)}>
          <textarea
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-describedby={helperId}
            aria-invalid={resolvedState === 'error'}
            className={clsx(styles.textarea, className)}
            style={{ resize }}
            data-testid={testId(tid, 'field')}
            {...rest}
          />
        </div>
        {(errorMessage || helperText) && (
          <p
            id={helperId}
            className={clsx(styles.helperText, resolvedState === 'error' && styles.helperError)}
            data-testid={testId(tid, 'helper')}
            role={resolvedState === 'error' ? 'alert' : undefined}
          >
            {errorMessage ?? helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
