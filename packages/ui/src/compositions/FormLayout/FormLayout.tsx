import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './FormLayout.module.css';

/* ---- Form ---- */
export interface FormLayoutProps extends React.FormHTMLAttributes<HTMLFormElement>, Testable {
  children: React.ReactNode;
  gap?: 'sm' | 'md' | 'lg';
}

export function FormLayout({ children, gap = 'md', testId: tid, className, ...rest }: FormLayoutProps) {
  return (
    <form
      className={clsx(styles.form, styles[`gap-${gap}`], className)}
      data-testid={testId(tid)}
      {...rest}
    >
      {children}
    </form>
  );
}

/* ---- FormRow - horizontal group ---- */
export interface FormRowProps extends Testable {
  children: React.ReactNode;
  columns?: number;
}

export function FormRow({ children, columns = 2, testId: tid }: FormRowProps) {
  return (
    <div
      className={styles.row}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      data-testid={testId(tid)}
    >
      {children}
    </div>
  );
}

/* ---- FormSection - grouped fields with a heading ---- */
export interface FormSectionProps extends Testable {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export function FormSection({ title, description, children, testId: tid }: FormSectionProps) {
  return (
    <section className={styles.section} data-testid={testId(tid)}>
      {(title || description) && (
        <div className={styles.sectionHeader} data-testid={testId(tid, 'header')}>
          {title && <h3 className={styles.sectionTitle} data-testid={testId(tid, 'title')}>{title}</h3>}
          {description && <p className={styles.sectionDesc} data-testid={testId(tid, 'description')}>{description}</p>}
        </div>
      )}
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

/* ---- FormActions - submit/cancel button row ---- */
export interface FormActionsProps extends Testable {
  children: React.ReactNode;
  align?: 'left' | 'right' | 'center' | 'between';
}

export function FormActions({ children, align = 'right', testId: tid }: FormActionsProps) {
  return (
    <div className={clsx(styles.actions, styles[`align-${align}`])} data-testid={testId(tid)}>
      {children}
    </div>
  );
}
