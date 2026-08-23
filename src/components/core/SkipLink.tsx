import type { ReactNode } from 'react'

import { tr } from '@/i18n/tr'
import styles from './SkipLink.module.css'

type SkipLinkProps = {
  href?: string
  children?: ReactNode
}

export function SkipLink({
  href = '#main',
  children = tr.nav.skipToContent,
}: SkipLinkProps) {
  return (
    <a href={href} className={styles.skipLink}>
      {children}
    </a>
  )
}
