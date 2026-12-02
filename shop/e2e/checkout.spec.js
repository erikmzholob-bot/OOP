import { test, expect } from '@playwright/test'

test('покупець оформлює замовлення', async ({ page, request }) => {
  // 1. Створюємо покупця через API (унікальне ім'я)
  const name = `E2E ${Date.now()}`
  await request.post('/api/users', { data: { name, role: 'user' } })

  // 2. Додаємо товар у кошик
  await page.goto('/')
  await page.getByRole('button', { name: 'У кошик' }).first().click()

  // 3. Переходимо в кошик через меню
  await page.getByRole('link', { name: /Кошик/ }).click()
  await expect(page.getByText('До сплати')).toBeVisible()

  // 4. Обираємо покупця і оформлюємо
  await page.locator('select').selectOption({ label: name })
  await page.getByRole('button', { name: 'Оформити замовлення' }).click()

  // 5. Потрапили на сторінку замовлень і бачимо своє замовлення
  await expect(page).toHaveURL('/orders')
  await expect(page.getByText(name)).toBeVisible()
})
