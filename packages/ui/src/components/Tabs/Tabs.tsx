import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Tabs.module.css';

export interface TabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
}

export type TabsVariant = 'line' | 'pill' | 'enclosed';

export interface TabsProps extends Testable {
  tabs: TabItem[];
  activeTab: string;
  onChange: (value: string) => void;
  variant?: TabsVariant;
  children?: React.ReactNode;
  /** If provided, renders tab panels inline. Keys should match tab values. */
  panels?: Record<string, React.ReactNode>;
}

export function Tabs({ tabs, activeTab, onChange, variant = 'line', children, panels, testId: tid }: TabsProps) {
  return (
    <div className={styles.root} data-testid={testId(tid)}>
      <div
        className={clsx(styles.tablist, styles[`variant-${variant}`])}
        role="tablist"
        data-testid={testId(tid, 'tablist')}
      >
        {tabs.map((tab) => {
          const isActive = tab.value === activeTab;
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.value}`}
              id={`tab-${tab.value}`}
              disabled={tab.disabled}
              className={clsx(styles.tab, isActive && styles.tabActive, tab.disabled && styles.tabDisabled)}
              onClick={() => !tab.disabled && onChange(tab.value)}
              data-testid={testId(tid, `tab-${tab.value}`)}
            >
              {isActive && variant !== 'line' && (
                <motion.span
                  layoutId={`tab-bg-${testId(tid)}`}
                  className={styles.tabBg}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              {tab.icon && <span className={styles.tabIcon} aria-hidden="true">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className={styles.tabBadge} data-testid={testId(tid, `tab-${tab.value}-badge`)}>
                  {tab.badge}
                </span>
              )}
              {isActive && variant === 'line' && (
                <motion.span
                  layoutId={`tab-underline-${testId(tid)}`}
                  className={styles.tabUnderline}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {panels && (
        <div className={styles.panelWrapper} data-testid={testId(tid, 'panels')}>
          {tabs.map((tab) => (
            <div
              key={tab.value}
              id={`panel-${tab.value}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.value}`}
              hidden={tab.value !== activeTab}
              className={styles.panel}
              data-testid={testId(tid, `panel-${tab.value}`)}
            >
              {panels[tab.value]}
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  );
}
