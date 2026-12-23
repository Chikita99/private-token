const { test, expect } = require('@playwright/test')
const { closeConsent } = require('../pages/consent')

// There is no saved session in this project yet, so this test cannot start signed in.
test.fixme('a signed-in user can open the account menu', async ({ page }) => {
  await page.goto('/')
  await closeConsent(page)
  await expect(page.locator('#header').getByText('Logged in as')).toBeVisible()
})
