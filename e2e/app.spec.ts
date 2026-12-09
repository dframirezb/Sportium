import { expect, test } from '@playwright/test';

test('shows the tab bar', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('ion-tab-bar')).toContainText('Casino');
});
