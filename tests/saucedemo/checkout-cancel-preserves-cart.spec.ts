import { test, expect } from '@playwright/test';

test.describe('Cart and Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Cancel checkout and preserve the cart', async ({ page }) => {
    // 1. Log in as standard_user with secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();

    // 2. Select Cancel.
    await page.getByRole('button', { name: 'Cancel' }).click();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    const cartItem = page.locator('.cart_item');
    await expect(cartItem).toHaveCount(1);
    await expect(cartItem.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
    await expect(cartItem.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
  });
});
