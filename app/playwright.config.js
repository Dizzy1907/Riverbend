// Screenshot checks: `npm run visual`. After art changes you meant to make, run `npm run visual:update` and look at the new pictures in app/shots.
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testMatch: 'visual.spec.js',
  snapshotPathTemplate: '{testDir}/shots/{arg}{ext}', // one set of pictures, the same on every machine
  expect: { toHaveScreenshot: { maxDiffPixels: 100, threshold: 0.1, animations: 'disabled' } },
  workers: 1,
  use: { channel: 'chrome', viewport: { width: 500, height: 820 }, deviceScaleFactor: 1 }, // uses the Chrome that is installed: no browser download
});
