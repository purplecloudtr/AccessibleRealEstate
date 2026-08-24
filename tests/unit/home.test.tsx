import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import HomePage from '@/app/page'
import { tr } from '@/i18n/tr'

// HomePage yalnız sayfa içeriğinden sorumludur; tek <main> landmark'ı
// root layout'a aittir ve e2e smoke testiyle doğrulanır.
describe('ana sayfa', () => {
  it('birinci seviye yerelleştirilmiş sayfa başlığını sunar', () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: tr.home.heading,
      }),
    ).toBeInTheDocument()
  })
})
