import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { SkipLink } from '@/components/core/SkipLink'
import { tr } from '@/i18n/tr'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: tr.site.name,
  description: tr.site.description,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <SkipLink />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  )
}
