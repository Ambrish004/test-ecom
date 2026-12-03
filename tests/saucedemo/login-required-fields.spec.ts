import { test, expect } from '@playwright/test';

test.describe('Login and Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // 1. Start a fresh browser session at the login page.
    await page.goto('https://www.saucedemo.com/');
  });

  test('Show required-field errors for missing login values', async ({ page }) => {
    const errorMessage = page.locator('[data-test="error"]');

    // 1. Select Login with both fields empty.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(errorMessage).toHaveText('Epic sadface: Username is required');

    // 2. Enter standard_user in Username, leave Password empty, and select Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(errorMessage).toHaveText('Epic sadface: Password is required');
  });
});
