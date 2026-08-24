import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { VisuallyHidden } from '@/components/core/VisuallyHidden'

describe('VisuallyHidden', () => {
  it('children içeriğini span ve visually-hidden class ile aria-hidden olmadan sunar', () => {
    render(<VisuallyHidden>Gizli açıklama</VisuallyHidden>)

    const element = screen.getByText('Gizli açıklama')

    expect(element.tagName).toBe('SPAN')
    expect(element).toHaveClass('visually-hidden')
    expect(element).not.toHaveAttribute('aria-hidden')
  })
})
