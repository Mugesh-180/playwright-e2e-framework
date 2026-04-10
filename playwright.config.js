const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  //retries:1,
  timeout: 30000,

  expect: {
    timeout: 5000
  },
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'retain-on-failure',
    //video :'retain-on-failure'

  },
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ]
});

