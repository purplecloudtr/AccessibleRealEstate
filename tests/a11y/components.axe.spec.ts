import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { tr } from '@/i18n/tr'

test('bileşen galerisi WCAG 2.2 AA axe taramasından ihlalsiz geçer', async ({
  page,
}) => {
  await page.goto('/dev/components')

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: tr.dev.components.title,
      exact: true,
    }),
  ).toBeVisible()

  const results = await new AxeBuilder({ page })
    .withTags([
      'wcag2a',
      'wcag2aa',
      'wcag21a',
      'wcag21aa',
      'wcag22aa',
    ])
    .analyze()

  expect(results.violations).toEqual([])
})
