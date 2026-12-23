# storefront-checks

Browser checks of the storefront, written in JavaScript with Playwright and installed with yarn.

```
yarn install
yarn playwright install chromium
yarn test
```

`BASE_URL` overrides the default address. The tests run as a visitor; nothing signs in.
