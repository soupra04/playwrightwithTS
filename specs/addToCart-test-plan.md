# Add to Cart Test Plan

## Application Overview

Tutorialsninja demo application Add to Cart functionality testing

## Test Scenarios

### 1. Add to Cart Suite

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add Single Item to Cart

**File:** `tests/addToCart/addSingleItem.spec.ts`

**Steps:**
  1. Navigate to product page (iPhone)
  2. Ensure quantity is 1
  3. Click Add to Cart button

**Expected Results:**
  - Success message 'Success: You have added iPhone to your shopping cart!' appears
  - Cart shows 1 item(s) with correct price

#### 1.2. Add Multiple Quantity

**File:** `tests/addToCart/addMultipleQty.spec.ts`

**Steps:**
  1. Navigate to product page
  2. Set quantity to 2
  3. Click Add to Cart button

**Expected Results:**
  - Success message appears
  - Cart shows 2 item(s) with total price 2 * item price

#### 1.3. Add Same Item Again

**File:** `tests/addToCart/addSameItemAgain.spec.ts`

**Steps:**
  1. Add item to cart first
  2. Navigate back to product page
  3. Set quantity to 3
  4. Click Add to Cart button
  5. Verify cart total increased by 3

**Expected Results:**
  - Success message appears
  - Cart quantity increases by the set amount

#### 1.4. Add with Quantity Zero

**File:** `tests/addToCart/addQtyZero.spec.ts`

**Steps:**
  1. Navigate to product page
  2. Set quantity to 0
  3. Click Add to Cart button
  4. Verify cart unchanged

**Expected Results:**
  - Success message appears
  - Cart quantity remains unchanged

#### 1.5. Add with Negative Quantity

**File:** `tests/addToCart/addNegativeQty.spec.ts`

**Steps:**
  1. Ensure cart has items
  2. Navigate to product page
  3. Set quantity to -1
  4. Click Add to Cart button
  5. Verify cart decreased

**Expected Results:**
  - Success message appears
  - Cart quantity decreases by 1

#### 1.6. Add Large Quantity

**File:** `tests/addToCart/addLargeQty.spec.ts`

**Steps:**
  1. Navigate to product page
  2. Set quantity to 100
  3. Click Add to Cart button
  4. Verify cart updated with 100 items

**Expected Results:**
  - Success message appears
  - Cart shows large quantity and correct total price

#### 1.7. Add Different Item

**File:** `tests/addToCart/addDifferentItem.spec.ts`

**Steps:**
  1. Navigate to product page for iPhone
  2. Add to cart
  3. Navigate to another product page (e.g., Apple Cinema 30")
  4. Click Add to Cart for that product
  5. Verify cart has both items

**Expected Results:**
  - Success message appears
  - Cart shows multiple different items

#### 1.8. Add Out of Stock Item

**File:** `tests/addToCart/addOutOfStock.spec.ts`

**Steps:**
  1. Navigate to out of stock product page
  2. Click Add to Cart button
  3. Verify item added to cart

**Expected Results:**
  - Success message appears
  - Cart shows item even if listed as out of stock

#### 1.9. Invalid Quantity Input

**File:** `tests/addToCart/invalidQtyText.spec.ts`

**Steps:**
  1. Navigate to product page
  2. Enter text 'abc' in quantity field
  3. Click Add to Cart button
  4. Verify appropriate error or no addition

**Expected Results:**
  - Error message or no addition if quantity is invalid text
