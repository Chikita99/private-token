const { test, expect } = require('@playwright/test')
const { ProductsPage } = require('../pages/ProductsPage')

test('all products are listed', async ({ page }) => {
  const products = new ProductsPage(page)
  await products.open()
  await expect(products.heading).toBeVisible()
  expect(await products.productCards.count()).toBeGreaterThan(0)
})

test('search finds a product by name', async ({ page }) => {
  const products = new ProductsPage(page)
  await products.open()
  await products.search('Blue Top')
  await expect(products.searchedHeading).toBeVisible()
  await expect(products.productCards.first()).toContainText('Blue Top')
})
