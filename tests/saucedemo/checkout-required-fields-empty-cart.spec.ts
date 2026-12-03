import { test, expect } from '@playwright/test';

test.describe('Cart and Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Validate checkout information from an empty cart', async ({ page }) => {
    // 1. Log in as standard_user with secret_sauce, open the cart while it is empty, and select Checkout.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Zip/Postal Code' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();

    const errorMessage = page.locator('[data-test="error"]');

    // 2. Select Continue with all fields blank.
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(errorMessage).toHaveText('Error: First Name is required');

    // 3. Enter Jane as First Name, leave the other fields blank, and select Continue.
    await page.getByRole('textbox', { name: 'First Name' }).fill('Jane');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(errorMessage).toHaveText('Error: Last Name is required');

    // 4. Enter Doe as Last Name, leave Zip/Postal Code blank, and select Continue.
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(errorMessage).toHaveText('Error: Postal Code is required');
  });
});
