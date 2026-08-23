import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { StatusBadge } from '@/components/core/StatusBadge'
import styles from '@/components/core/StatusBadge.module.css'

const tones = ['success', 'warning', 'error', 'info', 'neutral'] as const

describe('StatusBadge', () => {
  it('görünür metni trim ederek sunar; marker gizlenir ve canlı bölge semantiği eklemez', () => {
    const visibleText = 'Doğrulandı'

    const { container } = render(
      <StatusBadge tone="success">{`  ${visibleText}  `}</StatusBadge>,
    )

    const text = screen.getByText(visibleText)
    const outer = container.firstElementChild
    const marker = outer?.querySelector('svg')

    expect(text.tagName).toBe('SPAN')
    expect(text.textContent).toBe(visibleText)
    expect(text).toHaveClass(styles.text)
    expect(outer?.tagName).toBe('SPAN')
    expect(text.parentElement).toBe(outer)
    expect(outer).toHaveClass(styles.badge, styles.success)
    expect(outer).not.toHaveAttribute('role')
    expect(outer).not.toHaveAttribute('aria-live')
    expect(outer).not.toHaveAttribute('aria-atomic')
    expect(marker).toHaveAttribute('aria-hidden', 'true')
    expect(marker).toHaveAttribute('focusable', 'false')
  })

  it.each(tones)('tone %s ilgili class ile eşleşir', (tone) => {
    const { container } = render(<StatusBadge tone={tone}>Durum</StatusBadge>)

    expect(container.firstElementChild).toHaveClass(styles.badge, styles[tone])
  })

  it('caller className ile güvenli biçimde birleşir', () => {
    const { container } = render(
      <StatusBadge tone="info" className="ozel-rozet">
        Durum
      </StatusBadge>,
    )

    expect(container.firstElementChild).toHaveClass(
      styles.badge,
      styles.info,
      'ozel-rozet',
    )
  })

  it('yalnız boşluktan oluşan children açık hata ile reddedilir', () => {
    expect(() =>
      render(<StatusBadge tone="neutral">{'   '}</StatusBadge>),
    ).toThrow('StatusBadge children must contain visible text.')
  })
})
