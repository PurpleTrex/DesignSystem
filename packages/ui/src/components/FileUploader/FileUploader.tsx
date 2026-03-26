import React, { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './FileUploader.module.css';

export interface FileUploaderProps extends Testable {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // bytes
  disabled?: boolean;
  label?: string;
  helperText?: string;
  onFilesChange?: (files: File[]) => void;
  onError?: (error: string) => void;
}

export function FileUploader({
  accept,
  multiple = false,
  maxSize,
  disabled = false,
  label = 'Upload files',
  helperText,
  onFilesChange,
  onError,
  testId: tid,
}: FileUploaderProps) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((incoming: FileList | null) => {
    if (!incoming) return;
    const arr = Array.from(incoming);
    if (maxSize) {
      const oversized = arr.filter(f => f.size > maxSize);
      if (oversized.length) {
        const msg = `File too large. Max size: ${formatBytes(maxSize)}`;
        setError(msg);
        onError?.(msg);
        return;
      }
    }
    setError(null);
    const next = multiple ? [...files, ...arr] : arr;
    setFiles(next);
    onFilesChange?.(next);
  }, [files, maxSize, multiple, onFilesChange, onError]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled) handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div className={styles.wrapper} data-testid={testId(tid)}>
      {label && <p className={styles.label} data-testid={testId(tid, 'label')}>{label}</p>}

      <div
        className={clsx(styles.dropzone, dragging && styles.dragging, disabled && styles.disabled, error && styles.hasError)}
        onDragOver={e => { e.preventDefault(); if (!disabled) setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload area. Click or drag files here."
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        data-testid={testId(tid, 'dropzone')}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className={styles.hiddenInput}
          onChange={e => handleFiles(e.target.files)}
          data-testid={testId(tid, 'input')}
        />
        <div className={styles.dropzoneContent}>
          <UploadIcon />
          <p className={styles.dropzoneText}>
            <strong>Click to upload</strong> or drag and drop
          </p>
          {accept && <p className={styles.dropzoneHint}>{accept.replace(/,/g, ', ')}</p>}
          {maxSize && <p className={styles.dropzoneHint}>Max {formatBytes(maxSize)}</p>}
        </div>
      </div>

      {error && (
        <p className={styles.error} role="alert" data-testid={testId(tid, 'error')}>{error}</p>
      )}

      {helperText && !error && (
        <p className={styles.helperText} data-testid={testId(tid, 'helper')}>{helperText}</p>
      )}

      <AnimatePresence>
        {files.length > 0 && (
          <motion.ul
            className={styles.fileList}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            data-testid={testId(tid, 'file-list')}
          >
            {files.map((file, i) => (
              <motion.li
                key={`${file.name}-${i}`}
                className={styles.fileItem}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                data-testid={testId(tid, `file-${i}`)}
              >
                <FileIcon />
                <div className={styles.fileInfo}>
                  <span className={styles.fileName} data-testid={testId(tid, `filename-${i}`)}>{file.name}</span>
                  <span className={styles.fileSize}>{formatBytes(file.size)}</span>
                </div>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={e => { e.stopPropagation(); removeFile(i); }}
                  aria-label={`Remove ${file.name}`}
                  data-testid={testId(tid, `remove-${i}`)}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function UploadIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: 'var(--color-text-muted)' }}>
      <path d="M12 16V8M9 11l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 20h14a2 2 0 002-2V8l-5-5H7a2 2 0 00-2 2v13a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10 2H4a1 1 0 00-1 1v10a1 1 0 001 1h8a1 1 0 001-1V6l-3-4z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 2v4h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
