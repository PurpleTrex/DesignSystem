import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  group?: string;
}

export interface SelectProps extends Testable {
  options: SelectOption[];
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  multiple?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  id?: string;
}

const dropdownVariants = {
  hidden:  { opacity: 0, y: -6, scale: 0.98 },
  visible: { opacity: 1, y: 0,  scale: 1 },
};

export function Select({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  label,
  helperText,
  errorMessage,
  disabled = false,
  multiple = false,
  searchable = false,
  clearable = false,
  fullWidth = true,
  size = 'md',
  id,
  testId: tid,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const selectId = id ?? (label ? `select-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  const filteredOptions = searchable && search
    ? options.filter(o => o.label.toLowerCase().includes(search.toLowerCase()))
    : options;

  // Group options
  const grouped = filteredOptions.reduce<Record<string, SelectOption[]>>((acc, opt) => {
    const key = opt.group ?? '__ungrouped__';
    (acc[key] = acc[key] || []).push(opt);
    return acc;
  }, {});

  const handleSelect = useCallback((optValue: string) => {
    if (multiple) {
      const next = selectedValues.includes(optValue)
        ? selectedValues.filter(v => v !== optValue)
        : [...selectedValues, optValue];
      onChange?.(next);
    } else {
      onChange?.(optValue);
      setOpen(false);
      setSearch('');
    }
  }, [multiple, selectedValues, onChange]);

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(multiple ? [] : '');
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Focus search on open
  useEffect(() => {
    if (open && searchable) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [open, searchable]);

  const displayLabel = () => {
    if (selectedValues.length === 0) return null;
    if (multiple) {
      return selectedValues.map(v => options.find(o => o.value === v)?.label ?? v).join(', ');
    }
    return options.find(o => o.value === selectedValues[0])?.label ?? selectedValues[0];
  };

  const hasValue = selectedValues.length > 0;
  const isError = !!errorMessage;

  return (
    <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth)} data-testid={testId(tid)}>
      {label && (
        <label htmlFor={selectId} className={clsx(styles.label, disabled && styles.labelDisabled)} data-testid={testId(tid, 'label')}>
          {label}
        </label>
      )}

      <div ref={containerRef} className={styles.container}>
        <button
          id={selectId}
          type="button"
          className={clsx(styles.trigger, styles[`size-${size}`], isError && styles.triggerError, disabled && styles.triggerDisabled, open && styles.triggerOpen)}
          onClick={() => !disabled && setOpen(v => !v)}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={label}
          data-testid={testId(tid, 'trigger')}
        >
          <span className={clsx(styles.triggerValue, !hasValue && styles.placeholder)} data-testid={testId(tid, 'value')}>
            {hasValue ? displayLabel() : placeholder}
          </span>
          <span className={styles.triggerIcons}>
            {clearable && hasValue && (
              <span className={styles.clearBtn} onClick={handleClear} aria-label="Clear" data-testid={testId(tid, 'clear')}>
                <ClearIcon />
              </span>
            )}
            <ChevronIcon open={open} />
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              className={styles.dropdown}
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.15 }}
              role="listbox"
              aria-multiselectable={multiple}
              data-testid={testId(tid, 'dropdown')}
            >
              {searchable && (
                <div className={styles.searchWrapper} data-testid={testId(tid, 'search-wrapper')}>
                  <input
                    ref={searchRef}
                    type="text"
                    className={styles.search}
                    placeholder="Search..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    data-testid={testId(tid, 'search')}
                  />
                </div>
              )}

              <div className={styles.optionsList}>
                {filteredOptions.length === 0 && (
                  <div className={styles.empty} data-testid={testId(tid, 'empty')}>No options found</div>
                )}

                {Object.entries(grouped).map(([group, opts]) => (
                  <div key={group}>
                    {group !== '__ungrouped__' && (
                      <div className={styles.groupLabel} data-testid={testId(tid, `group-${group}`)}>{group}</div>
                    )}
                    {opts.map((opt, i) => {
                      const isSelected = selectedValues.includes(opt.value);
                      return (
                        <div
                          key={opt.value}
                          className={clsx(styles.option, isSelected && styles.optionSelected, opt.disabled && styles.optionDisabled)}
                          role="option"
                          aria-selected={isSelected}
                          aria-disabled={opt.disabled}
                          onClick={() => !opt.disabled && handleSelect(opt.value)}
                          data-testid={testId(tid, `option-${i}`)}
                        >
                          {multiple && (
                            <span className={clsx(styles.checkbox, isSelected && styles.checkboxChecked)} aria-hidden="true">
                              {isSelected && <CheckIcon />}
                            </span>
                          )}
                          <span>{opt.label}</span>
                          {!multiple && isSelected && (
                            <span className={styles.checkMark} aria-hidden="true"><CheckIcon /></span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {(errorMessage || helperText) && (
        <p className={clsx(styles.helperText, isError && styles.helperError)} role={isError ? 'alert' : undefined} data-testid={testId(tid, 'helper')}>
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      width="14" height="14" viewBox="0 0 14 14" fill="none"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.2 }}
      aria-hidden="true"
    >
      <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

function ClearIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
