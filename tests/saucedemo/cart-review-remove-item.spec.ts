import { test, expect } from '@playwright/test';

test.describe('Cart and Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Review and remove an item from the cart', async ({ page }) => {
    // 1. Log in as standard_user with secret_sauce, add Sauce Labs Bike Light, and open the cart.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

    const cartItem = page.locator('.cart_item');
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(cartItem).toHaveCount(1);
    await expect(cartItem.getByText('Sauce Labs Bike Light', { exact: true })).toBeVisible();
    await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
    await expect(cartItem.locator('[data-test="inventory-item-price"]')).toHaveText('$9.99');
    await expect(cartItem.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

    // 2. Select Remove for Sauce Labs Bike Light.
    await cartItem.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
  });
});
