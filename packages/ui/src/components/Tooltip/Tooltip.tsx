import React from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';
import * as RadixPopover from '@radix-ui/react-popover';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Tooltip.module.css';

/* ---- Tooltip ---- */

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  delayDuration?: number;
  testId?: string;
}

export function Tooltip({ content, children, side = 'top', delayDuration = 400, testId: tid }: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={delayDuration}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild data-testid={testId(tid, 'trigger')}>
          {children}
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={6}
            className={styles.tooltip}
            data-testid={testId(tid, 'content')}
          >
            {content}
            <RadixTooltip.Arrow className={styles.tooltipArrow} />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}

/* ---- Popover ---- */

export interface PopoverProps extends Testable {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  title?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  width?: string | number;
}

export function Popover({ trigger, children, side = 'bottom', align = 'center', title, open, onOpenChange, width = 280, testId: tid }: PopoverProps) {
  return (
    <RadixPopover.Root open={open} onOpenChange={onOpenChange}>
      <RadixPopover.Trigger asChild data-testid={testId(tid, 'trigger')}>
        {trigger}
      </RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
          side={side}
          align={align}
          sideOffset={8}
          className={styles.popover}
          style={{ width }}
          data-testid={testId(tid, 'content')}
        >
          {title && (
            <div className={styles.popoverHeader} data-testid={testId(tid, 'header')}>
              <p className={styles.popoverTitle}>{title}</p>
              <RadixPopover.Close className={styles.popoverClose} aria-label="Close" data-testid={testId(tid, 'close')}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M10.5 3.5l-7 7M3.5 3.5l7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </RadixPopover.Close>
            </div>
          )}
          <div className={styles.popoverBody} data-testid={testId(tid, 'body')}>
            {children}
          </div>
          <RadixPopover.Arrow className={styles.popoverArrow} />
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
