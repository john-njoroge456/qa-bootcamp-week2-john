import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/home-page';

test('search for pliers shows only products with pliers in their name', async ({ page }) => {
  const homePage = new Homepage(page);

  await homePage.goto();
  await homePage.search('pliers');
  await expect(homePage.searchResults('pliers')).toBeVisible();

  const names = homePage.productName;
  await expect(names).not.toHaveCount(0);
  await expect(names.filter({ hasNotText: /pliers/i })).toHaveCount(0);
});