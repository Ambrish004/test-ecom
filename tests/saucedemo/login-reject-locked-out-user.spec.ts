import { test, expect } from '@playwright/test';

test.describe('Login and Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // 1. Start a fresh browser session at the login page.
    await page.goto('https://www.saucedemo.com/');
  });

  test('Reject the locked-out user', async ({ page }) => {
    // 1. Start a fresh browser session, enter locked_out_user and secret_sauce, then select Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });
});
