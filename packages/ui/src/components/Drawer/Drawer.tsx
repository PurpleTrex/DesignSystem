import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Drawer.module.css';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg' | 'full';

export interface DrawerProps extends Testable {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: DrawerSide;
  size?: DrawerSize;
  title: string;
  description?: string;
  srTitle?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
  hideClose?: boolean;
}

const slideVariants: Record<DrawerSide, { hidden: Record<string, string | number>; visible: Record<string, string | number> }> = {
  left:   { hidden: { x: '-100%' }, visible: { x: 0 } },
  right:  { hidden: { x:  '100%' }, visible: { x: 0 } },
  top:    { hidden: { y: '-100%' }, visible: { y: 0 } },
  bottom: { hidden: { y:  '100%' }, visible: { y: 0 } },
};

export function Drawer({
  open,
  onOpenChange,
  side = 'right',
  size = 'md',
  title,
  description,
  srTitle = false,
  children,
  footer,
  hideClose = false,
  testId: tid,
}: DrawerProps) {
  const variants = slideVariants[side];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className={styles.overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                data-testid={testId(tid, 'overlay')}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <motion.div
                className={clsx(styles.drawer, styles[`side-${side}`], styles[`size-${size}`])}
                initial={variants.hidden}
                animate={variants.visible}
                exit={variants.hidden}
                transition={{ type: 'spring', stiffness: 350, damping: 35 }}
                data-testid={testId(tid)}
              >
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
                    <Dialog.Close className={styles.close} aria-label="Close" data-testid={testId(tid, 'close')}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </Dialog.Close>
                  )}
                </div>

                <div className={styles.body} data-testid={testId(tid, 'body')}>
                  {children}
                </div>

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
