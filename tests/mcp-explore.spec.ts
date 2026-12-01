import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/home-page';

test('Hand Tools filter shows in-stock and out-of-stock products and blocks adding out-of-stock items', async ({ page }) => {
  const homePage = new Homepage(page);

  await homePage.goto();

  const filterResponse = page.waitForResponse(
    (resp) => resp.url().includes('/products') && resp.request().method() === 'GET' && resp.status() === 200
  );
  const handToolsCheckbox = page.getByRole('checkbox', { name: 'Hand Tools' });
  await handToolsCheckbox.check();
  await filterResponse;

  await expect(handToolsCheckbox).toBeChecked();

  const combinationPliers = page.locator('a.card').filter({ hasText: 'Combination Pliers' });
  await expect(combinationPliers).toBeVisible();
  await expect(combinationPliers.locator('[data-test="out-of-stock"]')).toHaveCount(0);

  const longNosePliers = page.locator('a.card').filter({ hasText: 'Long Nose Pliers' });
  await expect(longNosePliers).toBeVisible();
  await expect(longNosePliers.locator('[data-test="out-of-stock"]')).toBeVisible();

  await longNosePliers.click();
  await expect(page.locator('[data-test="out-of-stock"]')).toBeVisible();
  await expect(page.locator('[data-test="add-to-cart"]')).toBeDisabled();
});