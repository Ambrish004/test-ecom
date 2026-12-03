# Sauce Demo Web Test Plan

## Application Overview

Browser-explored manual test plan for Sauce Demo at https://www.saucedemo.com/. Covers login and its validation, the six-product inventory and four sort modes, add/remove and cart behavior, checkout information validation, checkout cancellation, order totals, and order completion. Scenarios should be run independently from a fresh login session with an empty cart. No automation code is included.

## Test Scenarios

### 1. Login and Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Log in successfully as the standard user

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start a fresh browser session at https://www.saucedemo.com/.
    - expect: The Swag Labs login form shows Username, Password, and Login controls, along with the accepted-user list and shared password.
  2. Enter standard_user and secret_sauce, then select Login.
    - expect: The browser navigates to /inventory.html and shows the Products page.
    - expect: Six products are shown, the default sort is Name (A to Z), and the cart is empty.
    - expect: Pass if the inventory page loads; fail if login is rejected or the inventory is not shown.

#### 1.2. Show required-field errors for missing login values

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start a fresh browser session at the login page and select Login without entering either value.
    - expect: The form remains on the login page and displays “Epic sadface: Username is required”.
  2. Enter standard_user in Username, leave Password empty, and select Login.
    - expect: The form remains on the login page and displays “Epic sadface: Password is required”.

#### 1.3. Reject an incorrect password

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start a fresh browser session, enter standard_user and an incorrect password, then select Login.
    - expect: The login page remains open and displays “Epic sadface: Username and password do not match any user in this service”.
    - expect: Pass if the credentials are rejected; fail if the inventory page opens.

#### 1.4. Reject an unknown username

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start a fresh browser session, enter unknown_user and secret_sauce, then select Login.
    - expect: The login page remains open and displays “Epic sadface: Username and password do not match any user in this service”.
    - expect: Pass if the unknown account is rejected; fail if the inventory page opens.

#### 1.5. Reject the locked-out user

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Start a fresh browser session, enter locked_out_user and secret_sauce, then select Login.
    - expect: The login page remains open and displays “Epic sadface: Sorry, this user has been locked out.”
    - expect: Pass if the user is blocked with the lockout message; fail if the inventory page opens or a different result appears.

### 2. Inventory, Products, and Sorting

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify the product catalog and all sort modes

**File:** `tests/saucedemo/inventory.spec.ts`

**Steps:**
  1. Log in as standard_user with secret_sauce from a fresh session.
    - expect: The inventory contains six products and defaults to Name (A to Z): Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red).
  2. Select Name (Z to A).
    - expect: Products appear in this order: Test.allTheThings() T-Shirt (Red), Sauce Labs Onesie, Sauce Labs Fleece Jacket, Sauce Labs Bolt T-Shirt, Sauce Labs Bike Light, Sauce Labs Backpack.
  3. Select Price (low to high).
    - expect: Products appear in this order: Sauce Labs Onesie ($7.99), Sauce Labs Bike Light ($9.99), Sauce Labs Bolt T-Shirt ($15.99), Test.allTheThings() T-Shirt (Red) ($15.99), Sauce Labs Backpack ($29.99), Sauce Labs Fleece Jacket ($49.99).
  4. Select Price (high to low).
    - expect: Products appear in this order: Sauce Labs Fleece Jacket ($49.99), Sauce Labs Backpack ($29.99), Sauce Labs Bolt T-Shirt ($15.99), Test.allTheThings() T-Shirt (Red) ($15.99), Sauce Labs Bike Light ($9.99), Sauce Labs Onesie ($7.99).
    - expect: Pass if the selected sort and order match; fail if products are missing, duplicated, or incorrectly ordered.

#### 2.2. Add products and remove a product from the inventory page

**File:** `tests/saucedemo/inventory.spec.ts`

**Steps:**
  1. Log in as standard_user with secret_sauce from a fresh session.
    - expect: The inventory page is displayed with an empty cart.
  2. Select Add to cart for Sauce Labs Backpack.
    - expect: The cart badge shows 1 and the Backpack action changes to Remove.
  3. Select Add to cart for Sauce Labs Bike Light.
    - expect: The cart badge shows 2 and both product actions show Remove.
  4. Select Remove for Sauce Labs Backpack.
    - expect: The cart badge decreases to 1, the Backpack action returns to Add to cart, and the Bike Light remains selected.
    - expect: Pass if the badge and product actions reflect the remaining item; fail if the removed item remains in the cart.

### 3. Cart and Checkout

**Seed:** `tests/seed.spec.ts`

#### 3.1. Review and remove an item from the cart

**File:** `tests/saucedemo/cart.spec.ts`

**Steps:**
  1. Log in as standard_user with secret_sauce, add Sauce Labs Bike Light, and open the cart.
    - expect: Your Cart shows quantity 1 for Sauce Labs Bike Light at $9.99, with Remove, Continue Shopping, and Checkout controls.
  2. Select Remove for Sauce Labs Bike Light.
    - expect: The cart becomes empty, the cart control reads Cart, empty, and no product row remains.
    - expect: Continue Shopping and Checkout remain available.

#### 3.2. Validate checkout information from an empty cart

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Log in as standard_user with secret_sauce, open the cart while it is empty, and select Checkout.
    - expect: Checkout: Your Information opens even though the cart is empty. The form shows First Name, Last Name, Zip/Postal Code, Cancel, and Continue.
  2. Select Continue with all fields blank.
    - expect: The form remains open and displays “Error: First Name is required”.
  3. Enter Jane as First Name, leave the other fields blank, and select Continue.
    - expect: The form remains open and displays “Error: Last Name is required”.
  4. Enter Doe as Last Name, leave Zip/Postal Code blank, and select Continue.
    - expect: The form remains open and displays “Error: Postal Code is required”.
    - expect: Pass if each missing value is reported in this order; fail if the form advances or the wrong required-field error appears.

#### 3.3. Cancel checkout and preserve the cart

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Log in as standard_user with secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information opens for the cart containing the Backpack.
  2. Select Cancel.
    - expect: The browser returns to Your Cart, where Sauce Labs Backpack remains with quantity 1 and price $29.99.
    - expect: Pass if the item is preserved; fail if the cart is cleared or the user is sent to another page.

#### 3.4. Complete a valid one-item order

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Log in as standard_user with secret_sauce from a fresh session, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information opens with the Backpack in the cart.
  2. Enter Jane, Doe, and 10001 in First Name, Last Name, and Zip/Postal Code, then select Continue.
    - expect: Checkout: Overview shows one Sauce Labs Backpack at $29.99, Payment Information SauceCard #31337, Shipping Information Free Pony Express Delivery!, Item total $29.99, Tax $2.40, and Total $32.39.
  3. Select Finish.
    - expect: Checkout: Complete! appears with “Thank you for your order!” and the order-dispatched confirmation message.
    - expect: The cart is empty and Back Home and Generate PDF order controls are visible.
    - expect: Pass if the completion confirmation appears and the cart is empty; fail if the order remains at overview or no confirmation is shown.
