import { expect, test } from '@playwright/test'

import { tr } from '@/i18n/tr'

const buttonNames = tr.dev.components.button
const closedSummary = tr.dev.components.disclosure.closedSummary

// Vitrin DOM sırası: SkipLink → bg panel 5 enabled Button → surface
// panel 5 enabled Button → 4 disclosure summary. Her panelin 6. butonu
// disabled olduğundan Tab sırasına girmez. İki vitrin bağlamı aynı
// örnekleri yinelediği için erişilebilir adlar iki kez bulunur:
// .first() bg paneli, .nth(1) surface paneli temsil eder (DOM sırası).

test('skip link ilk Tab ile odaklanır, görsel gizlemesi kaldırılır ve Enter ile #main hedefine focus taşır', async ({
  page,
}) => {
  await page.goto('/')

  const skipLink = page.getByRole('link', { name: tr.nav.skipToContent })

  // Odak öncesi: clip deseniyle görsel olarak gizli (ağaçta kalır)
  await expect(skipLink).toHaveCSS('clip-path', 'inset(50%)')

  await page.keyboard.press('Tab')
  await expect(skipLink).toBeFocused()

  // Görünürlük kanıtının asıl kaynağı: gizleme stillerinin geri alınması
  await expect(skipLink).toHaveCSS('clip-path', 'none')
  await expect(skipLink).toHaveCSS('position', 'fixed')
  await expect(skipLink).toBeVisible()

  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
  await expect(page.getByRole('main')).toBeFocused()
})

test('enabled butonlar Tab sırasına girer, disabled atlanır ve focus-visible ring her iki zeminde görünür', async ({
  page,
}) => {
  await page.goto('/dev/components')

  const primaryMd = page.getByRole('button', {
    name: buttonNames.primaryMd,
    exact: true,
  })
  const ghost = page.getByRole('button', {
    name: buttonNames.ghost,
    exact: true,
  })

  await page.keyboard.press('Tab') // SkipLink
  await page.keyboard.press('Tab')
  await expect(primaryMd.first()).toBeFocused()

  // bg panelde 5 enabled buton: 4 Tab ile sonuncuya (ghost) ilerlenir
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab')
  }
  await expect(ghost.first()).toBeFocused()
  await expect(ghost.first()).toHaveCSS('outline-style', 'solid')
  await expect(ghost.first()).toHaveCSS('outline-width', '3px')
  await expect(ghost.first()).toHaveCSS('outline-offset', '2px')

  // bg panelin disabled butonu atlanır: sonraki odak surface ilk buton
  await page.keyboard.press('Tab')
  await expect(primaryMd.nth(1)).toBeFocused()

  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab')
  }
  await expect(ghost.nth(1)).toBeFocused()
  await expect(ghost.nth(1)).toHaveCSS('outline-style', 'solid')
  await expect(ghost.nth(1)).toHaveCSS('outline-width', '3px')
  await expect(ghost.nth(1)).toHaveCSS('outline-offset', '2px')

  // surface panelin disabled butonu da atlanır: sonraki odak ilk summary
  await page.keyboard.press('Tab')
  await expect(
    page.getByText(closedSummary, { exact: true }).first(),
  ).toBeFocused()
})

test('disclosure summary klavyeyle açılıp kapanır ve Shift+Tab geri döner', async ({
  page,
}) => {
  await page.goto('/dev/components')

  const firstSummary = page.getByText(closedSummary, { exact: true }).first()
  const closedDetails = page
    .locator('details', { hasText: closedSummary })
    .first()
  const ghost = page.getByRole('button', {
    name: buttonNames.ghost,
    exact: true,
  })

  // DOM sırasından türetilmiş sabit: 1 SkipLink + 10 enabled Button
  // sonrası ilk summary (Tab 12)
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab')
  }
  await expect(firstSummary).toBeFocused()
  await expect(closedDetails).not.toHaveAttribute('open')

  await page.keyboard.press('Enter')
  await expect(closedDetails).toHaveAttribute('open', '')

  await page.keyboard.press(' ')
  await expect(closedDetails).not.toHaveAttribute('open')

  await page.keyboard.press('Shift+Tab')
  await expect(ghost.nth(1)).toBeFocused()
})
