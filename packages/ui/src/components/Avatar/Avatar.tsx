import React from 'react';
import { clsx } from '../../utils/clsx';
import { testId } from '../../utils/testId';
import type { Testable } from '../../types/testable';
import styles from './Avatar.module.css';

export type AvatarSize   = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape  = 'circle' | 'square';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement>, Testable {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  /** Show an online/offline indicator dot. */
  status?: 'online' | 'offline' | 'busy' | 'away';
}

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function stringToColor(str: string): string {
  const colors = [
    '#e11d48', '#db2777', '#9333ea', '#7c3aed',
    '#4f46e5', '#2563eb', '#0891b2', '#0d9488',
    '#16a34a', '#65a30d', '#ca8a04', '#ea580c',
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ src, alt, name, size = 'md', shape = 'circle', status, className, testId: tid, ...rest }, ref) => {
    const [imgError, setImgError] = React.useState(false);
    const showImage = src && !imgError;
    const initials = getInitials(name);
    const bgColor = name ? stringToColor(name) : undefined;

    return (
      <span
        ref={ref}
        className={clsx(styles.avatar, styles[`size-${size}`], styles[`shape-${shape}`], className)}
        data-testid={testId(tid)}
        aria-label={alt ?? name ?? 'Avatar'}
        role="img"
        {...rest}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? name ?? ''}
            className={styles.image}
            onError={() => setImgError(true)}
            data-testid={testId(tid, 'image')}
          />
        ) : (
          <span
            className={styles.initials}
            style={bgColor ? { backgroundColor: bgColor } : undefined}
            aria-hidden="true"
            data-testid={testId(tid, 'initials')}
          >
            {initials}
          </span>
        )}

        {status && (
          <span
            className={clsx(styles.statusDot, styles[`status-${status}`])}
            aria-label={status}
            data-testid={testId(tid, 'status')}
          />
        )}
      </span>
    );
  }
);

Avatar.displayName = 'Avatar';
