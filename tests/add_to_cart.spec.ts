import { test, expect } from "@playwright/test";
import { Homepage } from "../pages/home-page";

test("Shopper adds Bolt Cutters to the cart and sees matching quantity and line total", async ({
  page,
}) => {
  const homePage = new Homepage(page);

  // 1. Open home page and search for Bolt Cutters
  await homePage.goto();
  await homePage.search("Bolt Cutters");
  await expect(homePage.searchResults("Bolt Cutters")).toBeVisible();

  await homePage.productName
    .filter({ hasText: "Bolt Cutters" })
    .first()
    .click();

  // 2. Wait for unit price to format on the product detail page, then read it
  const unitPriceLocator = page.locator('[data-test="unit-price"]');
  await expect(unitPriceLocator).toHaveText(/^\$?\d+\.\d{2}$/);
  const unitPriceText = (await unitPriceLocator.innerText()).trim();
  const expectedLineTotal = unitPriceText.startsWith("$")
    ? unitPriceText
    : `$${unitPriceText}`;

  await page.getByRole("button", { name: "Add to cart" }).click();

  // 3. Verify cart badge updates to 1 and open the cart
  const cartNav = page.locator('[data-test="nav-cart"]');
  await expect(cartNav).toContainText("1");
  await cartNav.click();

  // 4. Verify product title, quantity, and auto-retrying line total
  await expect(page.locator('[data-test="product-title"]')).toHaveText(
    "Bolt Cutters",
  );
  await expect(page.locator('[data-test="product-quantity"]')).toHaveValue("1");
  await expect(page.locator('[data-test="line-price"]')).toHaveText(
    expectedLineTotal,
  );
});
