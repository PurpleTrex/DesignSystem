import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Stepper.module.css';

export type StepStatus = 'complete' | 'current' | 'upcoming' | 'error';

export interface Step {
  label: string;
  description?: string;
  status?: StepStatus;
}

export interface StepperProps extends Testable {
  steps: Step[];
  activeStep: number;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'numbered' | 'dots';
}

export function Stepper({ steps, activeStep, orientation = 'horizontal', variant = 'numbered', testId: tid }: StepperProps) {
  const getStatus = (i: number): StepStatus => {
    if (steps[i].status) return steps[i].status!;
    if (i < activeStep) return 'complete';
    if (i === activeStep) return 'current';
    return 'upcoming';
  };

  return (
    <ol
      className={clsx(styles.stepper, styles[`orientation-${orientation}`])}
      aria-label="Progress steps"
      data-testid={testId(tid)}
    >
      {steps.map((step, i) => {
        const status = getStatus(i);
        const isLast = i === steps.length - 1;

        return (
          <li
            key={i}
            className={clsx(styles.step, styles[`status-${status}`], !isLast && styles.stepWithConnector)}
            data-testid={testId(tid, `step-${i}`)}
            aria-current={status === 'current' ? 'step' : undefined}
          >
            <div className={styles.stepInner}>
              {/* Icon */}
              <div className={clsx(styles.icon, styles[`icon-${variant}`])} data-testid={testId(tid, `icon-${i}`)}>
                {status === 'complete' && variant !== 'dots' && <CheckIcon />}
                {status === 'error'    && variant !== 'dots' && <ErrorIcon />}
                {status !== 'complete' && status !== 'error' && variant === 'numbered' && (
                  <span className={styles.number}>{i + 1}</span>
                )}
                {variant === 'dots' && <span className={styles.dot} />}
              </div>

              {/* Label */}
              {variant !== 'dots' && (
                <div className={styles.labelWrapper}>
                  <span className={styles.label} data-testid={testId(tid, `label-${i}`)}>{step.label}</span>
                  {step.description && (
                    <span className={styles.description} data-testid={testId(tid, `desc-${i}`)}>{step.description}</span>
                  )}
                </div>
              )}
            </div>

            {/* Connector */}
            {!isLast && (
              <div className={styles.connector} aria-hidden="true" data-testid={testId(tid, `connector-${i}`)}>
                <motion.div
                  className={styles.connectorFill}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: status === 'complete' ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
