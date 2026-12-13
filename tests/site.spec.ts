import { test, expect } from '@playwright/test'
test('quick search and bookmarked inputs', async ({ page }) => {
    await page.goto('/')
    const input = page.getByRole('main').getByRole('textbox', { name: 'Search calculators' })
    await input.fill('25% of 800')
    await input.press('Enter')
    await expect(page.locator('.result strong')).toHaveText('200')
    await page.getByRole('button', { name: /Favorite/ }).click()
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Favorites' }).locator('..')).toContainText('Percentage Calculator')
})
test('EMI schedule and invalid interest', async ({ page }) => {
    await page.goto('/emi-calculator')
    await page.getByText('View schedule').click()
    await expect(page.locator('tbody tr')).toHaveCount(60)
    await page.getByLabel('Annual rate %').fill('-5')
    await expect(
        page.getByRole('alert').filter({ hasText: 'Annual rate' })
    ).toBeVisible()
})
