import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { DisclosureSection } from '@/components/core/DisclosureSection'
import styles from '@/components/core/DisclosureSection.module.css'

describe('DisclosureSection', () => {
  it('native details/summary yapısını kurar, summary metnini trim eder ve children aktarır', () => {
    const summaryText = 'Kapalı örnek'

    const { container } = render(
      <DisclosureSection summary={`  ${summaryText}  `}>
        <p>İçerik metni</p>
      </DisclosureSection>,
    )

    const details = container.firstElementChild
    const summaryEl = details?.querySelector('summary')
    const contentEl = details?.querySelector('div')
    const content = screen.getByText('İçerik metni')

    expect(details?.tagName).toBe('DETAILS')
    expect(details?.firstElementChild).toBe(summaryEl)
    expect(summaryEl?.tagName).toBe('SUMMARY')
    expect(summaryEl?.textContent).toBe(summaryText)
    expect(contentEl?.tagName).toBe('DIV')
    expect(contentEl).toContainElement(content)
    expect(details).toHaveClass(styles.details)
    expect(summaryEl).toHaveClass(styles.summary)
    expect(contentEl).toHaveClass(styles.content)
  })

  it('varsayılan olarak kapalıdır; open prop ve temsilî native props aktarılır', () => {
    const { container: closedContainer } = render(
      <DisclosureSection summary="Bir">İçerik</DisclosureSection>,
    )

    expect(closedContainer.firstElementChild).not.toHaveAttribute('open')

    const { container: openContainer } = render(
      <DisclosureSection summary="İki" open id="ornek-panel" data-track="panel">
        İçerik
      </DisclosureSection>,
    )

    const details = openContainer.firstElementChild

    expect(details).toHaveAttribute('open')
    expect(details).toHaveAttribute('id', 'ornek-panel')
    expect(details).toHaveAttribute('data-track', 'panel')
  })

  it('summary tıklaması native open durumunu açar ve kapatır', async () => {
    const user = userEvent.setup()

    const { container } = render(
      <DisclosureSection summary="Panel">İçerik</DisclosureSection>,
    )

    const details = container.firstElementChild
    const summaryEl = details?.querySelector('summary')

    expect(details).not.toHaveAttribute('open')

    if (!(summaryEl instanceof HTMLElement)) {
      throw new Error('summary elementi bulunamadı')
    }

    await user.click(summaryEl)
    expect(details).toHaveAttribute('open')

    await user.click(summaryEl)
    expect(details).not.toHaveAttribute('open')
  })

  it('caller className ile güvenli biçimde birleşir', () => {
    const { container } = render(
      <DisclosureSection summary="Panel" className="ozel-panel">
        İçerik
      </DisclosureSection>,
    )

    expect(container.firstElementChild).toHaveClass(
      styles.details,
      'ozel-panel',
    )
  })

  it('yalnız boşluktan oluşan summary açık hata ile reddedilir', () => {
    expect(() =>
      render(<DisclosureSection summary={'   '}>İçerik</DisclosureSection>),
    ).toThrow('DisclosureSection summary must contain visible text.')
  })
})
