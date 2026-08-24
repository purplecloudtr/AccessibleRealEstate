import { expect, test } from '@playwright/test'

import { tr } from '@/i18n/tr'

const reflowViewport = {
  width: 320,
  height: 720,
} as const

test('ana sayfa 320 CSS px genişlikte içerik ve işlev kaybı olmadan reflow eder', async ({
  page,
}) => {
  await page.setViewportSize(reflowViewport)
  await page.goto('/')

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: tr.home.heading,
      exact: true,
    }),
  ).toBeVisible()

  const skipLink = page.getByRole('link', {
    name: tr.nav.skipToContent,
    exact: true,
  })

  await page.keyboard.press('Tab')
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()

  const dimensions = await page.locator('html').evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }))

  expect(dimensions.scrollWidth).toBe(dimensions.clientWidth)
})

test('bileşen galerisi 320 CSS px genişlikte tüm örnekleri korur ve yatay sayfa taşması üretmez', async ({
  page,
}) => {
  await page.setViewportSize(reflowViewport)
  await page.goto('/dev/components')

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: tr.dev.components.title,
      exact: true,
    }),
  ).toBeVisible()

  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(4)
  await expect(page.getByRole('main').getByRole('button')).toHaveCount(12)
  await expect(
    page.getByRole('img', {
      name: tr.dev.components.icon.searchLabel,
      exact: true,
    }),
  ).toHaveCount(2)
  await expect(
    page.getByText(tr.dev.components.statusBadge.neutral, {
      exact: true,
    }),
  ).toHaveCount(2)
  await expect(page.locator('details')).toHaveCount(4)

  const dimensions = await page.locator('html').evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }))

  expect(dimensions.scrollWidth).toBe(dimensions.clientWidth)
})
