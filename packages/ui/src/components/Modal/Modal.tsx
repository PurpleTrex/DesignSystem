import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Modal.module.css';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps extends Testable {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Visually hidden title (for screen readers only). Use when you render a visible title differently. */
  srTitle?: boolean;
  description?: string;
  size?: ModalSize;
  children: React.ReactNode;
  /** Footer slot — typically action buttons. */
  footer?: React.ReactNode;
  /** Hide the close button. @default false */
  hideClose?: boolean;
  /** Prevent closing on overlay click. @default false */
  preventClose?: boolean;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants = {
  hidden:  { opacity: 0, scale: 0.96, y: 8 },
  visible: { opacity: 1, scale: 1,    y: 0 },
};

const spring = { type: 'spring', stiffness: 400, damping: 30 };

export function Modal({
  open,
  onOpenChange,
  title,
  srTitle = false,
  description,
  size = 'md',
  children,
  footer,
  hideClose = false,
  preventClose = false,
  testId: tid,
}: ModalProps) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(v: boolean) => {
        if (!preventClose || !open) onOpenChange(v);
      }}
    >
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className={styles.overlay}
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{ duration: 0.15 }}
                data-testid={testId(tid, 'overlay')}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild onInteractOutside={(e: Event) => { if (preventClose) e.preventDefault(); }}>
              <motion.div
                className={clsx(styles.content, styles[`size-${size}`])}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={spring}
                data-testid={testId(tid)}
                role="dialog"
                aria-modal="true"
              >
                {/* Header */}
                <div className={styles.header} data-testid={testId(tid, 'header')}>
                  {srTitle ? (
                    <VisuallyHidden asChild>
                      <Dialog.Title>{title}</Dialog.Title>
                    </VisuallyHidden>
                  ) : (
                    <Dialog.Title className={styles.title} data-testid={testId(tid, 'title')}>
                      {title}
                    </Dialog.Title>
                  )}

                  {description && (
                    <Dialog.Description className={styles.description} data-testid={testId(tid, 'description')}>
                      {description}
                    </Dialog.Description>
                  )}

                  {!hideClose && (
                    <Dialog.Close
                      className={styles.closeButton}
                      aria-label="Close dialog"
                      data-testid={testId(tid, 'close')}
                    >
                      <CloseIcon />
                    </Dialog.Close>
                  )}
                </div>

                {/* Body */}
                <div className={styles.body} data-testid={testId(tid, 'body')}>
                  {children}
                </div>

                {/* Footer */}
                {footer && (
                  <div className={styles.footer} data-testid={testId(tid, 'footer')}>
                    {footer}
                  </div>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ---- Convenience trigger wrapper ---- */
export interface ModalTriggerProps {
  children: React.ReactNode;
}

export function ModalTrigger({ children }: ModalTriggerProps) {
  return <Dialog.Trigger asChild>{children}</Dialog.Trigger>;
}
