import type { DetailsHTMLAttributes, ReactNode } from 'react'

import styles from './DisclosureSection.module.css'

type NativeDetailsProps = Omit<
  DetailsHTMLAttributes<HTMLDetailsElement>,
  'children' | 'className' | 'name'
>

type DisclosureSectionProps = NativeDetailsProps & {
  summary: string
  children: ReactNode
  className?: string
}

export function DisclosureSection({
  summary,
  children,
  className,
  ...rest
}: DisclosureSectionProps) {
  const summaryText = summary.trim()

  if (summaryText.length === 0) {
    throw new Error('DisclosureSection summary must contain visible text.')
  }

  const classNames = [styles.details, className].filter(Boolean).join(' ')

  return (
    <details className={classNames} {...rest}>
      <summary className={styles.summary}>{summaryText}</summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
