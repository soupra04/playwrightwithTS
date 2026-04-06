import { test, expect } from '@playwright/test';

const LOGIN_URL = 'https://tutorialsninja.com/demo/index.php?route=account/login';
const ACCOUNT_URL = 'https://tutorialsninja.com/demo/index.php?route=account/account';
const VALID_EMAIL = 'soupra.cool+123@gmail.com';
const VALID_PASSWORD = '12345678';
const INVALID_EMAIL = 'invalid@example.com';
const INVALID_PASSWORD = 'wrongpass';
const WARNING_MESSAGE = 'Warning: No match for E-Mail Address and/or Password.';

// Helper functions
async function loginWithCredentials(page: any, email: string, password: string) {
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

async function assertWarningMessage(page: any) {
  await expect(page.locator('.alert-danger')).toContainText(WARNING_MESSAGE);
}

test.describe('Suite A — Smoke / Happy path', () => {
  test('L-001 Successful login (valid credentials)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);
    await expect(page.locator('#content h2')).toHaveText('My Account');
    await expect(page.getByRole('textbox', { name: 'E-Mail Address' })).not.toBeVisible();
  });

  test('L-002 Logout ends session (if Logout link exists)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await page.getByRole('link', { name: 'Logout' }).click();
    await page.goto(ACCOUNT_URL);
    await expect(page).toHaveURL(LOGIN_URL);
  });
});

test.describe('Suite B — Authentication failures (negative scenarios)', () => {
  test('L-101 Invalid email + valid password', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, INVALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(LOGIN_URL);
    await assertWarningMessage(page);
  });

  test('L-102 Valid email + invalid password', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, INVALID_PASSWORD);
    await expect(page).toHaveURL(LOGIN_URL);
    await assertWarningMessage(page);
  });

  test('L-103 Invalid email + invalid password', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, INVALID_EMAIL, INVALID_PASSWORD);
    await expect(page).toHaveURL(LOGIN_URL);
    await assertWarningMessage(page);
  });

  test('L-104 Multiple consecutive failed attempts (throttle/lockout behavior)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    for (let i = 0; i < 10; i++) {
      await loginWithCredentials(page, INVALID_EMAIL, INVALID_PASSWORD);
      // After first, warning appears
      if (i === 0) {
        await assertWarningMessage(page);
      }
    }
    // Check for lockout message or continued warning
    // TODO: Capture exact lockout text if present; assuming generic warning for now
    await expect(page.getByText(/Warning|exceeded.*login attempts|try again in/i)).toBeVisible();
    await expect(page).toHaveURL(LOGIN_URL);
  });
});

test.describe('Suite C — Field validation, error messages, and UX', () => {
  test('L-201 Submit with both fields empty', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(LOGIN_URL);
    // Assert no login; warning or field validation
    await expect(page.locator('.alert-danger')).toBeVisible();
  });

  test('L-202 Submit with email empty, password filled', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator('.alert-danger')).toBeVisible();
  });

  test('L-203 Submit with email filled, password empty', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill(VALID_EMAIL);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator('.alert-danger')).toBeVisible();
  });

  const invalidEmails = ['plainaddress', 'a@b', 'a@b.', 'a..b@example.com', 'a b@example.com'];
  for (const email of invalidEmails) {
    test(`L-204 Invalid email formats: ${email}`, async ({ page }) => {
      await page.goto(LOGIN_URL);
      await loginWithCredentials(page, email, VALID_PASSWORD);
      await expect(page).toHaveURL(LOGIN_URL);
      await expect(page.locator('.alert-danger')).toBeVisible();
    });
  }

  test('L-205 Warning message placement and persistence', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, INVALID_EMAIL, INVALID_PASSWORD);
    await assertWarningMessage(page);
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('test');
    await assertWarningMessage(page); // Should persist
  });
});

test.describe('Suite D — Boundary and edge cases', () => {
  test('L-301 Whitespace handling (email/password)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, ` ${VALID_EMAIL} `, ` ${VALID_PASSWORD} `);
    // Assuming trimmed and succeeds
    await expect(page).toHaveURL(ACCOUNT_URL);
  });

  test('L-302 Email case sensitivity', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL.toUpperCase(), VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);
  });

  test('L-303 Extremely long inputs (robustness)', async ({ page }) => {
    const longInput = 'a'.repeat(1000);
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, longInput, longInput);
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.getByText(WARNING_MESSAGE)).toBeVisible();
  });

  const specialStrings = ["' OR '1'='1", '<script>alert(1)</script>', '😀😀😀'];
  for (const str of specialStrings) {
    test(`L-304 Special characters / injection-like strings: ${str}`, async ({ page }) => {
      await page.goto(LOGIN_URL);
      await loginWithCredentials(page, str, str);
      await expect(page).toHaveURL(LOGIN_URL);
      await expect(page.getByText(WARNING_MESSAGE)).toBeVisible();
      // No script execution
      await expect(page.locator('dialog')).not.toBeVisible();
    });
  }
});

test.describe('Suite E — Navigation and redirect behavior', () => {
  test('L-401 Direct access to account page when logged out', async ({ page }) => {
    await page.goto(ACCOUNT_URL);
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('L-402 Return/back navigation after login', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await page.goto(LOGIN_URL); // Back to login
    await expect(page).toHaveURL(LOGIN_URL);
    // Should still be logged in if navigating to account
    await page.goto(ACCOUNT_URL);
    await expect(page).toHaveURL(ACCOUNT_URL);
  });

  test('L-403 Post-login redirect to originally requested page (if supported)', async ({ page }) => {
    // First, try to access protected page
    await page.goto(ACCOUNT_URL);
    // Should redirect to login
    await expect(page).toHaveURL(LOGIN_URL);
    // Then login
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    // Should go to account or original page; assuming account
    await expect(page).toHaveURL(ACCOUNT_URL);
  });
});

test.describe('Suite F — Session management', () => {
  test('L-501 Session persists across refresh', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await page.reload();
    await expect(page).toHaveURL(ACCOUNT_URL);
  });

  test('L-502 New browser context requires login', async ({ page, context }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    const newPage = await context.newPage();
    await newPage.goto(ACCOUNT_URL);
    await expect(newPage).toHaveURL(LOGIN_URL);
  });

  test('L-503 Multi-tab behavior', async ({ page, context }) => {
    await page.goto(LOGIN_URL);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    const newPage = await context.newPage();
    await newPage.goto(ACCOUNT_URL);
    await expect(newPage).toHaveURL(ACCOUNT_URL);
    // Logout in original tab
    await page.getByRole('link', { name: 'Logout' }).click();
    // Refresh new tab
    await newPage.reload();
    await expect(newPage).toHaveURL(LOGIN_URL);
  });
});

test.describe('Suite G — Forgotten password (link presence + navigation)', () => {
  test('L-601 Forgotten Password link navigates correctly', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.getByRole('link', { name: 'Forgotten Password' }).click();
    await expect(page).toHaveURL(/forgotten/);
  });

  test('L-602 Return from reset page to login', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.getByRole('link', { name: 'Forgotten Password' }).click();
    // Assuming back link or navigation
    await page.goBack();
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.getByRole('textbox', { name: 'E-Mail Address' })).toBeVisible();
  });
});

test.describe('Suite H — Non-functional checks (lightweight, Playwright-friendly)', () => {
  test('L-701 Basic accessibility checks (sanity)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('textbox', { name: 'E-Mail Address' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Login' })).toBeFocused();
  });

  test('L-702 Performance sanity (page responsiveness)', async ({ page }) => {
    const start = Date.now();
    await page.goto(LOGIN_URL);
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - start;
    expect(loadTime).toBeLessThan(15000); // 15s threshold
  });
});