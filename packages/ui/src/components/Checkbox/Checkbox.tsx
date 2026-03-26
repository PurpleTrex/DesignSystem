import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Checkbox.module.css';

/* ---- Checkbox ---- */

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>,
    Testable {
  label?: string;
  helperText?: string;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helperText, indeterminate = false, className, testId: tid, id, disabled, ...rest }, ref) => {
    const checkId = id ?? (label ? `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    const setRef = (el: HTMLInputElement | null) => {
      if (el) el.indeterminate = indeterminate;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = el;
    };

    return (
      <div className={clsx(styles.wrapper, disabled && styles.disabled)} data-testid={testId(tid)}>
        <div className={styles.row}>
          <input
            ref={setRef}
            type="checkbox"
            id={checkId}
            disabled={disabled}
            className={clsx(styles.input, className)}
            data-testid={testId(tid, 'input')}
            {...rest}
          />
          {label && (
            <label htmlFor={checkId} className={styles.label} data-testid={testId(tid, 'label')}>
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

Checkbox.displayName = 'Checkbox';

/* ---- Radio ---- */

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>,
    Testable {
  label?: string;
  helperText?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, helperText, className, testId: tid, id, disabled, ...rest }, ref) => {
    const radioId = id ?? (label ? `radio-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    return (
      <div className={clsx(styles.wrapper, disabled && styles.disabled)} data-testid={testId(tid)}>
        <div className={styles.row}>
          <input
            ref={ref}
            type="radio"
            id={radioId}
            disabled={disabled}
            className={clsx(styles.input, styles.radio, className)}
            data-testid={testId(tid, 'input')}
            {...rest}
          />
          {label && (
            <label htmlFor={radioId} className={styles.label} data-testid={testId(tid, 'label')}>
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

Radio.displayName = 'Radio';

/* ---- RadioGroup ---- */

export interface RadioOption {
  value: string;
  label: string;
  helperText?: string;
  disabled?: boolean;
}

export interface RadioGroupProps extends Testable {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  direction?: 'vertical' | 'horizontal';
}

export function RadioGroup({ name, options, value, onChange, label, direction = 'vertical', testId: tid }: RadioGroupProps) {
  return (
    <fieldset className={styles.fieldset} data-testid={testId(tid)}>
      {label && (
        <legend className={styles.legend} data-testid={testId(tid, 'legend')}>
          {label}
        </legend>
      )}
      <div className={clsx(styles.group, direction === 'horizontal' && styles.horizontal)}>
        {options.map((opt, i) => (
          <Radio
            key={opt.value}
            name={name}
            value={opt.value}
            label={opt.label}
            helperText={opt.helperText}
            disabled={opt.disabled}
            checked={value === opt.value}
            onChange={() => onChange?.(opt.value)}
            testId={testId(tid, `option-${i}`)}
          />
        ))}
      </div>
    </fieldset>
  );
}
