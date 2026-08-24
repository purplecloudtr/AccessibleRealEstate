import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SkipLink } from '@/components/core/SkipLink'
import { tr } from '@/i18n/tr'

describe('SkipLink', () => {
  it('varsayılan olarak tr metniyle ve #main hedefiyle link render eder', () => {
    render(<SkipLink />)

    const link = screen.getByRole('link', { name: tr.nav.skipToContent })

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '#main')
  })

  it('gereksiz explicit role, tabIndex veya aria-label eklemez', () => {
    render(<SkipLink />)

    const link = screen.getByRole('link', { name: tr.nav.skipToContent })

    expect(link).not.toHaveAttribute('role')
    expect(link).not.toHaveAttribute('tabIndex')
    expect(link).not.toHaveAttribute('aria-label')
  })

  it('href ve erişilebilir ad caller tarafından override edilebilir', () => {
    render(<SkipLink href="#custom-target">Özel atlama metni</SkipLink>)

    const link = screen.getByRole('link', { name: 'Özel atlama metni' })

    expect(link).toHaveAttribute('href', '#custom-target')
  })
})
