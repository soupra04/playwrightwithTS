# Login Test Plan (Playwright + TS) — Comprehensive

## Application under test
- **Site**: Tutorialsninja Demo (OpenCart)
- **Login URL**: `https://tutorialsninja.com/demo/index.php?route=account/login`
- **Post-login URL (expected)**: `https://tutorialsninja.com/demo/index.php?route=account/account`
- **Seed test (used for exploration)**: `tests/seed.spec.ts`

## Scope
- **In scope**: Returning Customer login form (email + password), authentication outcomes, messaging, redirects, and session behavior.
- **Out of scope (unless added later)**: Registration flow, account profile management, checkout flows.

## Test data / accounts
- **Valid user (seed)**:
  - Email: `soupra.cool+123@gmail.com`
  - Password: `12345678`
- **Invalid user**: an email that is not registered, e.g. `invalid@example.com`
- **Special accounts (create/prepare if feasible)**:
  - **Locked/throttled** account (if the app enforces lockout/rate limits)
  - **Disabled** account (if supported by the app/admin)

## Common preconditions (unless overridden per test)
- Browser is launched with a clean context (no existing session cookies/storage).
- User is on the login page (`route=account/login`).
- Page is fully loaded and the Returning Customer section is visible.

## Key UI elements (expected)
- **Email** textbox labeled **E-Mail Address**
- **Password** textbox labeled **Password**
- **Login** button
- **Forgotten Password** link (typically present on OpenCart login pages)
- **Warning banner** on failed auth:
  - `Warning: No match for E-Mail Address and/or Password.`

---

## Suite A — Smoke / Happy path

### L-001 Successful login (valid credentials)
- **Preconditions**: Valid user exists (seed credentials).
- **Steps**:
  1. Enter valid email.
  2. Enter valid password.
  3. Click **Login**.
- **Expected results**:
  - Navigates to `route=account/account`.
  - “My Account” content is visible (e.g., heading/landmark for account page).
  - Login form is no longer shown.

### L-002 Logout ends session (if Logout link exists)
- **Preconditions**: User is logged in (complete L-001).
- **Steps**:
  1. Click **Logout**.
  2. Navigate to `route=account/account`.
- **Expected results**:
  - User is logged out and cannot access account page without re-authentication.
  - If redirected, it should return to login page or show a logged-out state.

---

## Suite B — Authentication failures (negative scenarios)

### L-101 Invalid email + valid password
- **Preconditions**: None.
- **Steps**: Enter unregistered email + valid password, click **Login**.
- **Expected results**:
  - Stays on login page.
  - Warning message is visible: `Warning: No match for E-Mail Address and/or Password.`

### L-102 Valid email + invalid password
- **Preconditions**: Valid user exists.
- **Steps**: Enter valid email + wrong password, click **Login**.
- **Expected results**:
  - Stays on login page.
  - Warning message is visible: `Warning: No match for E-Mail Address and/or Password.`

### L-103 Invalid email + invalid password
- **Steps**: Enter unregistered email + wrong password, click **Login**.
- **Expected results**: Same as L-101 (generic warning, no login).

### L-104 Multiple consecutive failed attempts (throttle/lockout behavior)
- **Preconditions**: Use a dedicated test account if lockouts can impact real users.
- **Steps**:
  1. Attempt login with invalid credentials N times (e.g., 5–10).
  2. Attempt once more.
- **Expected results**:
  - Either continues to show the generic warning, **or** shows a lockout/throttle message (capture exact text if present).
  - No successful login occurs.

---

## Suite C — Field validation, error messages, and UX

### L-201 Submit with both fields empty
- **Steps**: Click **Login** with both fields empty.
- **Expected results**:
  - No login.
  - Error behavior is consistent and user-facing (either:
    - generic warning banner, or
    - field-level validation for required inputs).

### L-202 Submit with email empty, password filled
- **Steps**: Leave email empty, fill password, click **Login**.
- **Expected results**:
  - No login.
  - Appropriate error shown (generic warning or required field indicator).

### L-203 Submit with email filled, password empty
- **Steps**: Fill email, leave password empty, click **Login**.
- **Expected results**:
  - No login.
  - Appropriate error shown.

### L-204 Invalid email formats (validation vs server error messaging)
- **Data set**:
  - `plainaddress`
  - `a@b`
  - `a@b.`
  - `a..b@example.com`
  - `a b@example.com`
- **Steps**: Try each email with any password, click **Login**.
- **Expected results**:
  - Either client-side validation blocks submit, or server returns the same generic warning.
  - No page crash; message remains understandable.

### L-205 Warning message placement and persistence
- **Steps**:
  1. Trigger a failed login.
  2. Edit a field (email/password).
- **Expected results**:
  - Warning is visible in a consistent location (typically top alert).
  - If it disappears, it should do so predictably (e.g., on navigation or next submit), not randomly.

---

## Suite D — Boundary and edge cases

### L-301 Whitespace handling (email/password)
- **Data set**:
  - Email with leading/trailing spaces: `" soupra.cool+123@gmail.com "`
  - Password with leading/trailing spaces: `" 12345678 "`
- **Steps**: Attempt login with whitespace variants.
- **Expected results**:
  - Behavior is consistent and secure:
    - Email may be trimmed (login succeeds), or not trimmed (login fails with warning), but must not produce ambiguous states.

### L-302 Email case sensitivity
- **Steps**: Attempt login using different casing, e.g. `SOUPRA.COOL+123@GMAIL.COM`.
- **Expected results**:
  - Typically succeeds (email comparisons are usually case-insensitive); if it fails, error messaging remains correct.

### L-303 Extremely long inputs (robustness)
- **Steps**:
  1. Paste very long email/password strings (e.g., 256–2048 chars).
  2. Submit.
- **Expected results**:
  - No UI crash/hang.
  - App returns a safe failure state (warning or validation).
  - No unexpected navigation.

### L-304 Special characters / injection-like strings (security robustness)
- **Data set**:
  - `"' OR '1'='1"`
  - `<script>alert(1)</script>`
  - `😀😀😀`
- **Steps**: Use these strings in email/password and submit.
- **Expected results**:
  - No script execution.
  - No server error page disclosed to user.
  - Login does not succeed unless credentials are truly valid.

---

## Suite E — Navigation and redirect behavior

### L-401 Direct access to account page when logged out
- **Steps**: Navigate directly to `route=account/account` without logging in.
- **Expected results**:
  - Redirects to login page, or shows a login prompt.

### L-402 Return/back navigation after login
- **Preconditions**: Logged in.
- **Steps**:
  1. Navigate to login page URL in the same session.
  2. Use browser Back/Forward around login/account pages.
- **Expected results**:
  - User remains authenticated.
  - No confusing loop or stale error banners.

### L-403 Post-login redirect to originally requested page (if supported)
- **Steps**:
  1. Attempt to access a protected page while logged out.
  2. Log in.
- **Expected results**:
  - Either redirects to the originally requested page (preferred), or goes to My Account; behavior should be consistent.

---

## Suite F — Session management

### L-501 Session persists across refresh
- **Preconditions**: Logged in.
- **Steps**: Refresh My Account page.
- **Expected results**: Still logged in; no redirect to login.

### L-502 New browser context requires login
- **Preconditions**: Logged in in Context A.
- **Steps**:
  1. Open a new browser context (fresh session).
  2. Navigate to `route=account/account`.
- **Expected results**: Requires login (no session bleed).

### L-503 Multi-tab behavior
- **Preconditions**: Logged in.
- **Steps**:
  1. Open My Account in two tabs.
  2. Log out in tab 1.
  3. Interact/refresh tab 2.
- **Expected results**: Tab 2 reflects logged-out state (redirect or access denied).

---

## Suite G — Forgotten password (link presence + navigation)

### L-601 Forgotten Password link navigates correctly
- **Steps**: Click **Forgotten Password**.
- **Expected results**:
  - Navigates to a password reset page (capture expected route and key UI elements).

### L-602 Return from reset page to login
- **Preconditions**: On forgotten password page.
- **Steps**: Use provided navigation (Back or login link).
- **Expected results**: Returns to login page and form is usable.

---

## Suite H — Non-functional checks (lightweight, Playwright-friendly)

### L-701 Basic accessibility checks (sanity)
- **Steps**:
  1. Tab through the login form controls.
  2. Verify focus order: Email → Password → Login (and then auxiliary links).
- **Expected results**:
  - Logical focus order and visible focus indicator.
  - Inputs are discoverable via accessible names (“E-Mail Address”, “Password”).

### L-702 Performance sanity (page responsiveness)
- **Steps**: Measure time to interactive for login page and post-login navigation (basic thresholds).
- **Expected results**: No abnormal slowdowns/regressions (define target thresholds for your environment).

---

## Execution notes (Playwright)
- Prefer reusing selectors already proven in your tests:
  - `getByRole('textbox', { name: 'E-Mail Address' })`
  - `getByRole('textbox', { name: 'Password' })`
  - `getByRole('button', { name: 'Login' })`
- For messaging assertions, prefer exact text match for the known warning:
  - `Warning: No match for E-Mail Address and/or Password.`
- For tests that could trigger lockout/throttle, isolate them and use a dedicated account to avoid impacting other runs.

