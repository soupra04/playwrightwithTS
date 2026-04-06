# Login Test Plan

## Application Overview

Tutorialsninja demo application login functionality testing

## Test Scenarios

### 1. Login Suite

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful Login

**File:** `tests/login/login.spec.ts`

**Steps:**
  1. Navigate to login page
  2. Enter valid email address
  3. Enter valid password
  4. Click Login button

**Expected Results:**
  - User is redirected to My Account page

#### 1.2. Invalid Email Login

**File:** `tests/login/invalidEmail.spec.ts`

**Steps:**
  1. Navigate to login page
  2. Enter invalid email address
  3. Enter valid password
  4. Click Login button

**Expected Results:**
  - Error message 'Warning: No match for E-Mail Address and/or Password.' is displayed

#### 1.3. Invalid Password Login

**File:** `tests/login/invalidPassword.spec.ts`

**Steps:**
  1. Navigate to login page
  2. Enter valid email address
  3. Enter invalid password
  4. Click Login button

**Expected Results:**
  - Error message 'Warning: No match for E-Mail Address and/or Password.' is displayed

#### 1.4. Multiple Failed Login Attempts

**File:** `tests/login/multipleAttempts.spec.ts`

**Steps:**
  1. Navigate to login page
  2. Enter invalid credentials multiple times
  3. Click Login button repeatedly

**Expected Results:**
  - Error message 'Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour.' is displayed or similar

#### 1.5. Empty Fields Login

**File:** `tests/login/emptyFields.spec.ts`

**Steps:**
  1. Navigate to login page
  2. Leave email and password fields empty
  3. Click Login button

**Expected Results:**
  - Login form remains accessible, no login occurs
