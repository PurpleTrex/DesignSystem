import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import { Heading } from '../../components/Heading';
import styles from './HeroSection.module.css';

export interface HeroSectionProps extends Testable {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  media?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 28 } },
};

export function HeroSection({ eyebrow, title, subtitle, actions, media, align = 'center', className, testId: tid }: HeroSectionProps) {
  return (
    <section className={clsx(styles.hero, styles[`align-${align}`], className)} data-testid={testId(tid)}>
      <motion.div
        className={styles.content}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {eyebrow && (
          <motion.span variants={item} className={styles.eyebrow} data-testid={testId(tid, 'eyebrow')}>
            {eyebrow}
          </motion.span>
        )}
        <motion.div variants={item} data-testid={testId(tid, 'title')}>
          <Heading level={1} size="2xl">{title}</Heading>
        </motion.div>
        {subtitle && (
          <motion.p variants={item} className={styles.subtitle} data-testid={testId(tid, 'subtitle')}>
            {subtitle}
          </motion.p>
        )}
        {actions && (
          <motion.div variants={item} className={styles.actions} data-testid={testId(tid, 'actions')}>
            {actions}
          </motion.div>
        )}
      </motion.div>
      {media && (
        <div className={styles.media} data-testid={testId(tid, 'media')}>
          {media}
        </div>
      )}
    </section>
  );
}
