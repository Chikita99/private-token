const { closeConsent } = require('./consent')

class ProductsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page
    this.heading = page.getByRole('heading', { name: 'All Products' })
    this.searchInput = page.locator('#search_product')
    this.searchButton = page.locator('#submit_search')
    this.searchedHeading = page.getByRole('heading', { name: 'Searched Products' })
    this.productCards = page.locator('.features_items .product-image-wrapper')
  }

  async open() {
    await this.page.goto('/products')
    await closeConsent(this.page)
  }

  async search(text) {
    await this.searchInput.fill(text)
    await this.searchButton.click()
  }
}

module.exports = { ProductsPage }
