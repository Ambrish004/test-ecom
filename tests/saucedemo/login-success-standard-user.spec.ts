import { test, expect } from '@playwright/test';

test.describe('Login and Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // 1. Start a fresh browser session at https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');
  });

  test('Log in successfully as the standard user', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByText('standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user')).toBeVisible();
    await expect(page.getByText('secret_sauce')).toBeVisible();

    // 2. Enter standard_user and secret_sauce, then select Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('.inventory_item_name')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
    await expect(page.locator('select.product_sort_container')).toHaveValue('az');
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
