import { test, expect } from '@playwright/test'

test('на головній 6 товарів і працює пошук', async ({ page }) => {
  await page.goto('/')

  // 6 кнопок «У кошик» = 6 карток
  await expect(page.getByRole('button', { name: 'У кошик' })).toHaveCount(6)

  // Шукаємо «миша» — лишається одна картка
  await page.getByPlaceholder('Пошук товару...').fill('миша')
  await expect(page.getByRole('button', { name: 'У кошик' })).toHaveCount(1)
})
