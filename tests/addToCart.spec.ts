import { test, expect } from '@playwright/test';

test.describe('Add to Cart Suite', () => {
  test('Add Single Item to Cart', async ({ page }) => {
    // Login to the application
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to home page
    await page.getByRole('link', { name: 'Qafox.com' }).click();

    // Search for iPhone
    await page.getByRole('textbox', { name: 'Search' }).fill('iPhone');
    await page.locator('#search').getByRole('button').click();

    // Navigate to iPhone product page
    await page.locator('h4').getByRole('link', { name: 'iPhone' }).click();
    await page.waitForLoadState('networkidle');

    // Ensure quantity is 1 (default)
    await expect(page.getByRole('textbox', { name: 'Qty' })).toHaveValue('1');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).toBeVisible();

  });

  test.fixme('Success message not shown for quantity 2', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to iPhone product page directly
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Set quantity to 2
    await page.getByRole('textbox', { name: 'Qty' }).fill('2');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).not.toBeVisible();

    // Verify cart (approximate check)
    await expect(page.getByRole('button', { name: /Shopping Cart/ })).toBeVisible();
  });

  test.fixme('Second add does not show success message', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to iPhone product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Add item first
    // Check if Add to Cart button is visible and enabled
    const addToCartButton1 = page.locator('#button-cart');
    await addToCartButton1.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton1.count());
    console.log('Add to Cart button is visible');
    const isEnabled1 = await addToCartButton1.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled1);

    // Click Add to Cart button
    await addToCartButton1.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts1 = page.locator('.alert');
    console.log('Number of alerts:', await alerts1.count());
    if (await alerts1.count() > 0) {
      console.log('Alert text:', await alerts1.first().textContent());
    }
    // Check for any success text
    const successText1 = page.locator('text=/Success/');
    console.log('Success text count:', await successText1.count());
    if (await successText1.count() > 0) {
      console.log('Success text:', await successText1.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).toBeVisible();

    // Navigate back to product page (using breadcrumb)
    await page.locator('.breadcrumb a').last().click();

    // Set quantity to 3
    await page.getByRole('textbox', { name: 'Qty' }).fill('3');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).not.toBeVisible();

    // Verify cart increased
    await expect(page.getByRole('button', { name: /Shopping Cart/ })).toBeVisible();
  });

  test('Add with Quantity Zero', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to iPhone product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Set quantity to 0
    await page.getByRole('textbox', { name: 'Qty' }).fill('0');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).not.toBeVisible();

    // Cart unchanged (hard to verify with existing items)
  });

  test.fixme('Success message shown for negative quantity', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Assume cart has items (from previous tests)

    // Navigate to iPhone product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Set quantity to -1
    await page.getByRole('textbox', { name: 'Qty' }).fill('-1');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).toBeVisible();

    // Cart decreased (approximate)
  });

  test.fixme('Success message shown for large quantity', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to iPhone product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Set quantity to 100
    await page.getByRole('textbox', { name: 'Qty' }).fill('100');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).toBeVisible();

    // Cart updated
    await expect(page.getByRole('button', { name: /Shopping Cart/ })).toBeVisible();
  });

  test.fixme('Second add does not show success message', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to iPhone product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Add to cart
    // Check if Add to Cart button is visible and enabled
    const addToCartButton1 = page.locator('#button-cart');
    await addToCartButton1.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton1.count());
    console.log('Add to Cart button is visible');
    const isEnabled1 = await addToCartButton1.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled1);

    // Click Add to Cart button
    await addToCartButton1.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts1 = page.locator('.alert');
    console.log('Number of alerts:', await alerts1.count());
    if (await alerts1.count() > 0) {
      console.log('Alert text:', await alerts1.first().textContent());
    }
    // Check for any success text
    const successText1 = page.locator('text=/Success/');
    console.log('Success text count:', await successText1.count());
    if (await successText1.count() > 0) {
      console.log('Success text:', await successText1.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).toBeVisible();

    // Navigate to Apple Cinema 30" product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=42');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for Apple Cinema 30"');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added Apple Cinema 30" to your shopping cart!/')).not.toBeVisible();

    // Cart has both items
    await expect(page.getByRole('button', { name: /Shopping Cart/ })).toBeVisible();
  });

  test('Add Out of Stock Item', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to out of stock product (iPhone is out of stock)
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify success message
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).toBeVisible();

    // Item added to cart
  });

  test.fixme('Success message not shown for invalid quantity', async ({ page }) => {
    // Login
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();

    // Navigate to iPhone product page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40');

    // Enter invalid quantity 'abc'
    await page.getByRole('textbox', { name: 'Qty' }).fill('abc');

    // Check if Add to Cart button is visible and enabled
    const addToCartButton = page.locator('#button-cart');
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`add to car button locator`, await addToCartButton.count());
    console.log('Add to Cart button is visible');
    const isEnabled = await addToCartButton.isEnabled();
    console.log('Add to Cart button is enabled:', isEnabled);

    // Click Add to Cart button
    await addToCartButton.click();
    console.log('Clicked Add to Cart for iPhone');

    // Wait a bit and check for any alerts
    await page.waitForTimeout(2000);
    const alerts = page.locator('.alert');
    console.log('Number of alerts:', await alerts.count());
    if (await alerts.count() > 0) {
      console.log('Alert text:', await alerts.first().textContent());
    }
    // Check for any success text
    const successText = page.locator('text=/Success/');
    console.log('Success text count:', await successText.count());
    if (await successText.count() > 0) {
      console.log('Success text:', await successText.first().textContent());
    }

    // Verify no success message or error
    await expect(page.locator('text=/Success: You have added iPhone to your shopping cart!/')).not.toBeVisible();
    // Or check for error, but assuming no addition
  });
});