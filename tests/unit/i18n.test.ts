import { describe, expect, it } from 'vitest'

import { tr } from '@/i18n/tr'

describe('i18n/tr', () => {
  it('site adı ve açıklaması tanımlıdır', () => {
    expect(tr.site.name.length).toBeGreaterThan(0)
    expect(tr.site.description.length).toBeGreaterThan(0)
  })
})
