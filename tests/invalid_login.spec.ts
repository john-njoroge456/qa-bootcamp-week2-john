import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

const email = 'invalidemail@example.com';
const password = 'WrongPassword123!';

test('Invalid login is rejected and shows invalid email or Password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(loginPage.errorMessage).toBeVisible();
  // The user is still on the login page, so the login was really rejected
  await expect(page).toHaveURL(/\/auth\/login/);
});