import { test, expect } from '@playwright/test';

test.describe('Inventory, Products, and Sorting', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Add products and remove a product from the inventory page', async ({ page }) => {
    // 1. Log in as standard_user with secret_sauce from a fresh session.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    const backpackAdd = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const backpackRemove = page.locator('[data-test="remove-sauce-labs-backpack"]');
    const bikeLightAdd = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    const bikeLightRemove = page.locator('[data-test="remove-sauce-labs-bike-light"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    // 2. Select Add to cart for Sauce Labs Backpack.
    await backpackAdd.click();
    await expect(cartBadge).toHaveText('1');
    await expect(backpackRemove).toBeVisible();

    // 3. Select Add to cart for Sauce Labs Bike Light.
    await bikeLightAdd.click();
    await expect(cartBadge).toHaveText('2');
    await expect(backpackRemove).toBeVisible();
    await expect(bikeLightRemove).toBeVisible();

    // 4. Select Remove for Sauce Labs Backpack.
    await backpackRemove.click();
    await expect(cartBadge).toHaveText('1');
    await expect(backpackAdd).toBeVisible();
    await expect(bikeLightRemove).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
  });
});
