/** Closes the cookie consent dialog when it covers the page. */
async function closeConsent(page) {
  const consent = page.locator('.fc-consent-root').getByRole('button', { name: 'Consent' })
  try {
    await consent.click({ timeout: 3000 })
  } catch {
    // no dialog on this visit
  }
}

module.exports = { closeConsent }
