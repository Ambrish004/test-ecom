import { test, expect } from '@playwright/test';

test.describe('Login and Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // 1. Start a fresh browser session at the login page.
    await page.goto('https://www.saucedemo.com/');
  });

  test('Reject an incorrect password', async ({ page }) => {
    // 1. Start a fresh browser session, enter standard_user and an incorrect password, then select Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('incorrect_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });
});
