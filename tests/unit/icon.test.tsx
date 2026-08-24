import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Icon } from '@/components/core/Icon'
import styles from '@/components/core/Icon.module.css'

describe('Icon', () => {
  it('dekoratif dalda svg erişilebilirlik ağacından gizlenir ve ortak markup sözleşmesini uygular', () => {
    const { container } = render(
      <Icon>
        <circle cx="11" cy="11" r="7" />
      </Icon>,
    )

    const svg = container.querySelector('svg')

    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
    expect(svg).not.toHaveAttribute('role')
    expect(svg).not.toHaveAttribute('aria-label')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('width', '1em')
    expect(svg).toHaveAttribute('height', '1em')
    expect(svg).toHaveClass(styles.icon, styles.md)
    expect(container.querySelector('circle')).toBeInTheDocument()
  })

  it('anlamlı dalda label trim edilir, role="img" ve trim edilmiş aria-label uygulanır', () => {
    render(
      <Icon label="  Arama simgesi  ">
        <circle cx="11" cy="11" r="7" />
      </Icon>,
    )

    const svg = screen.getByRole('img', { name: 'Arama simgesi' })

    expect(svg).toHaveAttribute('aria-label', 'Arama simgesi')
    expect(svg).not.toHaveAttribute('aria-hidden')
    expect(svg).toHaveAttribute('focusable', 'false')
  })

  it('yalnız boşluktan oluşan label açık hata ile reddedilir', () => {
    expect(() =>
      render(
        <Icon label="   ">
          <circle cx="11" cy="11" r="7" />
        </Icon>,
      ),
    ).toThrow('Icon label must contain non-whitespace text.')
  })

  it('caller size, viewBox ve className seçimlerini uygular', () => {
    const { container } = render(
      <Icon size="lg" viewBox="0 0 16 16" className="ozel-ikon">
        <circle cx="8" cy="8" r="6" />
      </Icon>,
    )

    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('viewBox', '0 0 16 16')
    expect(svg).toHaveClass(styles.icon, styles.lg, 'ozel-ikon')
  })
})
