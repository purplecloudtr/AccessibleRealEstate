import type { ReactNode } from 'react'

import styles from './Icon.module.css'

type IconProps = {
  label?: string
  size?: 'sm' | 'md' | 'lg'
  viewBox?: string
  className?: string
  children: ReactNode
}

export function Icon({
  label,
  size = 'md',
  viewBox = '0 0 24 24',
  className,
  children,
}: IconProps) {
  const classNames = [styles.icon, styles[size], className]
    .filter(Boolean)
    .join(' ')

  // Meaningful kullanım: label bilinçli olarak verilmiş.
  if (label !== undefined) {
    const trimmedLabel = label.trim()

    if (trimmedLabel.length === 0) {
      throw new Error('Icon label must contain non-whitespace text.')
    }

    return (
      <svg
        viewBox={viewBox}
        width="1em"
        height="1em"
        className={classNames}
        role="img"
        aria-label={trimmedLabel}
        focusable="false"
      >
        {children}
      </svg>
    )
  }

  // Dekoratif kullanım: label verilmemiş.
  return (
    <svg
      viewBox={viewBox}
      width="1em"
      height="1em"
      className={classNames}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}
