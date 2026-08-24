import type { ReactNode } from 'react'

import { Icon } from './Icon'
import styles from './StatusBadge.module.css'

type StatusTone = 'success' | 'warning' | 'error' | 'info' | 'neutral'

type StatusBadgeProps = {
  tone: StatusTone
  children: string
  className?: string
}

/* Dekoratif marker glyph'leri — label'sız <Icon> içinde kullanılır,
   bu yüzden erişilebilirlik ağacında görünmezler; anlamı görünür
   metin taşır. Stroke/fill/boyut Icon.module.css'ten gelir. */
const toneMarkers: Record<StatusTone, ReactNode> = {
  success: <path d="M5 13l4 4L19 7" />,
  warning: (
    <>
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </>
  ),
  neutral: <circle cx="12" cy="12" r="9" />,
}

export function StatusBadge({ tone, children, className }: StatusBadgeProps) {
  const text = children.trim()

  if (text.length === 0) {
    throw new Error('StatusBadge children must contain visible text.')
  }

  const classNames = [styles.badge, styles[tone], className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classNames}>
      <Icon size="sm">{toneMarkers[tone]}</Icon>
      <span className={styles.text}>{text}</span>
    </span>
  )
}
