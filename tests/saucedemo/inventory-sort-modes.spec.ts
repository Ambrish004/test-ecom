import { test, expect } from '@playwright/test';

const ascendingNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

test.describe('Inventory, Products, and Sorting', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Verify the product catalog and all sort modes', async ({ page }) => {
    // 1. Log in as standard_user with secret_sauce from a fresh session.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    const productNames = page.locator('[data-test="inventory-item-name"]');
    const productPrices = page.locator('[data-test="inventory-item-price"]');
    const sort = page.locator('select.product_sort_container');

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(productNames).toHaveCount(6);
    await expect(productNames).toHaveText(ascendingNames);
    await expect(sort).toHaveValue('az');

    // 2. Select Name (Z to A).
    await sort.selectOption('za');
    await expect(sort).toHaveValue('za');
    await expect(productNames).toHaveText([...ascendingNames].reverse());

    // 3. Select Price (low to high).
    await sort.selectOption('lohi');
    await expect(sort).toHaveValue('lohi');
    await expect(productNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await expect(productPrices).toHaveText(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);

    // 4. Select Price (high to low).
    await sort.selectOption('hilo');
    await expect(sort).toHaveValue('hilo');
    await expect(productNames).toHaveText([
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ]);
    await expect(productPrices).toHaveText(['$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99']);
  });
});
