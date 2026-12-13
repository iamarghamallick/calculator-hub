import { test, expect } from '@playwright/test'

test('saved theme survives hydration, reload and navigation', async ({page}) => {
  await page.emulateMedia({colorScheme:'light'})
  const menu = page.getByRole('combobox', {name:'Theme'})
  async function ready() {
    // The privacy control is rendered only after the client effect on a fresh profile.
    await expect(page.getByRole('button',{name:'Essential only'})).toBeVisible()
  }
  async function verify(theme:string, dark:boolean) {
    await expect(menu).toHaveValue(theme)
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
    await expect(page.locator('body')).toHaveCSS('background-color',dark?'rgb(16, 24, 38)':'rgb(243, 246, 250)')
  }
  await page.goto('/')
  await ready()
  await menu.selectOption('dark')
  await page.reload()
  await ready()
  await verify('dark',true)
  await page.goto('/emi-calculator')
  await ready()
  await verify('dark',true)
  await page.emulateMedia({colorScheme:'dark'})
  await menu.selectOption('light')
  await page.reload()
  await ready()
  await verify('light',false)
  await menu.selectOption('system')
  await page.reload()
  await ready()
  await verify('system',true)
})
