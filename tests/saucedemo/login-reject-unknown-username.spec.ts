import { test, expect } from '@playwright/test';

test.describe('Login and Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // 1. Start a fresh browser session at the login page.
    await page.goto('https://www.saucedemo.com/');
  });

  test('Reject an unknown username', async ({ page }) => {
    // 1. Start a fresh browser session, enter unknown_user and secret_sauce, then select Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('unknown_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });
});
