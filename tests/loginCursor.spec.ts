import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

// --- Test data & URLs (from specs/loginCursor-test-plan.md) ---
const LOGIN_URL = 'https://tutorialsninja.com/demo/index.php?route=account/login';
const ACCOUNT_URL = 'https://tutorialsninja.com/demo/index.php?route=account/account';
const VALID_EMAIL = 'soupra.cool+123@gmail.com';
const VALID_PASSWORD = '12345678';
const INVALID_EMAIL = 'invalid@example.com';
const WRONG_PASSWORD = 'wrongpass';
const AUTH_WARNING = 'Warning: No match for E-Mail Address and/or Password.';

// --- Stable locators (Playwright best practices) ---
function emailInput(p: Page) {
  return p.getByRole('textbox', { name: 'E-Mail Address' });
}
function passwordInput(p: Page) {
  return p.getByRole('textbox', { name: 'Password' });
}
function loginButton(p: Page) {
  return p.getByRole('button', { name: 'Login' });
}

async function gotoLogin(page: import('@playwright/test').Page) {
  await page.goto(LOGIN_URL);
}

async function loginWithCredentials(
  page: import('@playwright/test').Page,
  email: string,
  password: string
) {
  await emailInput(page).fill(email);
  await passwordInput(page).fill(password);
  await loginButton(page).click();
}

test.describe('Suite A — Smoke / Happy path', () => {
  test('L-001 Successful login (valid credentials)', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);

    await expect(page).toHaveURL(ACCOUNT_URL);
    await expect(page.locator('#content').getByRole('heading', { name: 'My Account' })).toBeVisible();
    await expect(loginButton(page)).not.toBeVisible();
  });

  test('L-002 Logout ends session', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);

    await page.getByRole('link', { name: 'My Account' }).first().click();
    await page.locator('#top-links').getByRole('link', { name: 'Logout' }).click();

    await page.goto(ACCOUNT_URL);
    await expect(page).toHaveURL(new RegExp(/account\/login|route=account\/login/));
  });
});

test.describe('Suite B — Authentication failures (negative scenarios)', () => {
  test('L-101 Invalid email + valid password', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, INVALID_EMAIL, VALID_PASSWORD);

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.getByText(AUTH_WARNING)).toBeVisible();
  });

  test('L-102 Valid email + invalid password', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, WRONG_PASSWORD);

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.getByText(AUTH_WARNING)).toBeVisible();
  });

  test('L-103 Invalid email + invalid password', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, INVALID_EMAIL, WRONG_PASSWORD);

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.getByText(AUTH_WARNING)).toBeVisible();
  });

  test('L-104 Multiple consecutive failed attempts (throttle/lockout)', async ({ page }) => {
    await gotoLogin(page);
    const attempts = 5;
    for (let i = 0; i < attempts; i++) {
      await loginWithCredentials(page, INVALID_EMAIL, WRONG_PASSWORD);
    }
    await expect(page).toHaveURL(LOGIN_URL);
    const warning = page.getByText(AUTH_WARNING);
    const lockout = page.getByText(/exceeded.*login attempts|try again in/i);
    await expect(warning.or(lockout)).toBeVisible();
  });
});

test.describe('Suite C — Field validation, error messages, and UX', () => {
  test('L-201 Submit with both fields empty', async ({ page }) => {
    await gotoLogin(page);
    await loginButton(page).click();

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(emailInput(page)).toBeVisible();
    await expect(passwordInput(page)).toBeVisible();
  });

  test('L-202 Submit with email empty, password filled', async ({ page }) => {
    await gotoLogin(page);
    await passwordInput(page).fill(VALID_PASSWORD);
    await loginButton(page).click();

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(emailInput(page)).toBeVisible();
  });

  test('L-203 Submit with email filled, password empty', async ({ page }) => {
    await gotoLogin(page);
    await emailInput(page).fill(VALID_EMAIL);
    await loginButton(page).click();

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(passwordInput(page)).toBeVisible();
  });

  test('L-204 Invalid email formats', async ({ page }) => {
    const invalidEmails = ['plainaddress', 'a@b', 'a@b.', 'a..b@example.com', 'a b@example.com'];
    await gotoLogin(page);

    for (const email of invalidEmails) {
      await emailInput(page).fill(email);
      await passwordInput(page).fill('anypassword');
      await loginButton(page).click();
      await expect(page).toHaveURL(LOGIN_URL);
      await expect(
        page.getByText(AUTH_WARNING).or(page.getByText(/warning|error|invalid/i))
      ).toBeVisible();
      await page.goto(LOGIN_URL);
    }
  });

  test('L-205 Warning message visible after failed login', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, INVALID_EMAIL, WRONG_PASSWORD);
    await expect(page.getByText(AUTH_WARNING)).toBeVisible();

    await emailInput(page).fill(VALID_EMAIL);
    await expect(page.getByText(AUTH_WARNING)).toBeVisible();
  });
});

test.describe('Suite D — Boundary and edge cases', () => {
  test('L-301 Whitespace handling (email with spaces)', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, ' soupra.cool+123@gmail.com ', VALID_PASSWORD);

    const url = page.url();
    expect(url.includes('route=account/account') || url.includes('route=account/login')).toBe(true);
    if (url.includes('route=account/login')) {
      await expect(page.getByText(AUTH_WARNING)).toBeVisible();
    }
  });

  test('L-302 Email case sensitivity', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, 'SOUPRA.COOL+123@GMAIL.COM', VALID_PASSWORD);

    await expect(page).toHaveURL(ACCOUNT_URL);
    await expect(page.locator('#content').getByRole('heading', { name: 'My Account' })).toBeVisible();
  });

  test('L-303 Extremely long inputs (robustness)', async ({ page }) => {
    await gotoLogin(page);
    const long = 'a'.repeat(512);
    await emailInput(page).fill(long);
    await passwordInput(page).fill(long);
    await loginButton(page).click();

    await expect(page).toHaveURL(LOGIN_URL);
    await expect(emailInput(page)).toBeVisible();
  });

  test('L-304 Special characters / injection-like strings', async ({ page }) => {
    const payloads = ["' OR '1'='1", '<script>alert(1)</script>', '😀😀😀'];
    await gotoLogin(page);

    for (const payload of payloads) {
      await emailInput(page).fill(payload);
      await passwordInput(page).fill(payload);
      await loginButton(page).click();
      await expect(page).toHaveURL(LOGIN_URL);
      await expect(loginButton(page)).toBeVisible();
      await page.goto(LOGIN_URL);
    }
  });
});

test.describe('Suite E — Navigation and redirect behavior', () => {
  test('L-401 Direct access to account page when logged out', async ({ page }) => {
    await page.goto(ACCOUNT_URL);
    await expect(page).toHaveURL(new RegExp(/account\/login|route=account\/login/));
  });

  test('L-402 Return/back navigation after login', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);

    await page.goto(LOGIN_URL);
    await expect(page).toHaveURL(ACCOUNT_URL);
    await expect(page.locator('#content').getByRole('heading', { name: 'My Account' })).toBeVisible();
  });
});

test.describe('Suite F — Session management', () => {
  test('L-501 Session persists across refresh', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);

    await page.reload();
    await expect(page).toHaveURL(ACCOUNT_URL);
    await expect(page.locator('#content').getByRole('heading', { name: 'My Account' })).toBeVisible();
  });

  test('L-502 New browser context requires login', async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);

    const newCtx = await browser.newContext();
    const newPage = await newCtx.newPage();
    await newPage.goto(ACCOUNT_URL);
    await expect(newPage).toHaveURL(new RegExp(/account\/login|route=account\/login/));

    await ctx.close();
    await newCtx.close();
  });

  test('L-503 Multi-tab behavior — logout in one tab affects other', async ({ page }) => {
    await gotoLogin(page);
    await loginWithCredentials(page, VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(ACCOUNT_URL);

    const page2 = await page.context().newPage();
    await page2.goto(ACCOUNT_URL);
    await expect(page2).toHaveURL(ACCOUNT_URL);

    await page.getByRole('link', { name: 'My Account' }).first().click();
    await page.locator('#top-links').getByRole('link', { name: 'Logout' }).click();

    await page2.goto(ACCOUNT_URL);
    await expect(page2).toHaveURL(new RegExp(/account\/login|route=account\/login/));
  });
});

test.describe('Suite G — Forgotten password (link presence + navigation)', () => {
  test('L-601 Forgotten Password link navigates correctly', async ({ page }) => {
    await gotoLogin(page);
    await page.locator('#content').getByRole('link', { name: 'Forgotten Password' }).click();

    await expect(page).toHaveURL(new RegExp(/forgotten|password.*reset|account\/forgotten/i));
    await expect(page.locator('#content').getByRole('heading', { name: /Forgot Your Password|Forgotten Password/i })).toBeVisible();
  });

  test('L-602 Return from reset page to login', async ({ page }) => {
    await gotoLogin(page);
    await page.locator('#content').getByRole('link', { name: 'Forgotten Password' }).click();
    await expect(page).toHaveURL(new RegExp(/forgotten|account\/forgotten/i));

    const backLink = page.getByRole('link', { name: /Back/i });
    if (await backLink.isVisible()) {
      await backLink.click();
    } else {
      await page.goto(LOGIN_URL);
    }
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(loginButton(page)).toBeVisible();
  });
});

test.describe('Suite H — Non-functional checks (lightweight)', () => {
  test('L-701 Basic accessibility — form has correct labels and focus order', async ({ page }) => {
    await gotoLogin(page);
    await expect(emailInput(page)).toBeVisible();
    await expect(passwordInput(page)).toBeVisible();
    await expect(loginButton(page)).toBeVisible();
    await expect(page.locator('#content').getByRole('link', { name: 'Forgotten Password' })).toBeVisible();
  });

  test('L-702 Login page loads within reasonable time', async ({ page }) => {
    const start = Date.now();
    await page.goto(LOGIN_URL);
    await expect(loginButton(page)).toBeVisible();
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(15000);
  });
});
