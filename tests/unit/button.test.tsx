import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from '@/components/core/Button'
import styles from '@/components/core/Button.module.css'

describe('Button', () => {
  it('varsayılan native semantiği uygular: erişilebilir ad, type="button", varsayılan class eşlemesi ve gereksiz attribute yok', () => {
    render(<Button>Kaydet</Button>)

    const button = screen.getByRole('button', { name: 'Kaydet' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(styles.button, styles.primary, styles.md)
    expect(button).not.toHaveAttribute('role')
    expect(button).not.toHaveAttribute('tabIndex')
    expect(button).not.toHaveAttribute('aria-disabled')
  })

  it('caller type="submit" ile varsayılanı override edebilir', () => {
    render(<Button type="submit">Gönder</Button>)

    expect(screen.getByRole('button', { name: 'Gönder' })).toHaveAttribute(
      'type',
      'submit',
    )
  })

  it('variant, size ve caller className seçimlerini birlikte class eşlemesine yansıtır', () => {
    render(
      <Button variant="danger" size="lg" className="ozel-sinif">
        Sil
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Sil' })).toHaveClass(
      styles.button,
      styles.danger,
      styles.lg,
      'ozel-sinif',
    )
  })

  it('disabled ve temsilî native props gerçek butona aktarılır', () => {
    render(
      <Button
        disabled
        name="action"
        value="save"
        data-track="kaydet"
        aria-label="İlanı kaydet"
      >
        Kaydet
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'İlanı kaydet' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('name', 'action')
    expect(button).toHaveAttribute('value', 'save')
    expect(button).toHaveAttribute('data-track', 'kaydet')
    expect(button).toHaveAttribute('aria-label', 'İlanı kaydet')
  })

  it('onClick aktarımı çalışır; disabled iken tetiklenmez', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <>
        <Button onClick={onClick}>Aktif</Button>
        <Button onClick={onClick} disabled>
          Pasif
        </Button>
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Aktif' }))
    await user.click(screen.getByRole('button', { name: 'Pasif' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
