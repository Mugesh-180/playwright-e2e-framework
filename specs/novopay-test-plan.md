# Novopay DSA Add-On Cards – Test Plan

**URL:** https://ddp-qa.novopay.in/dsa-addOnCards/dashboard  
**Application:** HDFC Bank DSA Add-On Card Application  
**Created:** 2026-04-06

---

## Application Overview

The dashboard presents a form titled **"Let's Get Started"** with the following fields:

| Field | Type | Required |
|---|---|---|
| Registered Mobile Number | Text input (`input#_r_2_`) | Yes |
| Last 4 Digits of your Credit Card | Text input (`input#_r_3_`) | Yes |
| Validate using | Radio: Date of Birth / PAN | Yes |
| PAN | Text input (`input#_r_9_`) – shown when PAN selected | Conditional |
| Date of Birth | Date picker (`input#_r_6_`) – shown when DOB selected | Conditional |
| Consent 1 | Checkbox (triggers scroll-to-bottom modal) | Yes |
| Consent 2 | Checkbox (triggers scroll-to-bottom modal) | Yes |
| Continue | `button.MuiButton-contained` | — |

---

## Test Scenarios

---

### 1. Happy Path – PAN Validation

**Seed:** `tests/novopay.spec.ts`

#### 1.1 Complete Form Fill with PAN and Click Continue

**Steps:**
1. Navigate to `https://ddp-qa.novopay.in/dsa-addOnCards/dashboard`
2. Enter Mobile Number: `8096405721` in "Registered Mobile Number" field
3. Enter `9905` in "Last 4 Digits of your Credit Card" field
4. Click **PAN** radio button under "Validate using"
5. Enter `AACPD1034L` in the PAN input field
6. Click Consent checkbox 1 → Modal opens → Click "Go to Bottom" → Click "Accept and Continue"
7. Click Consent checkbox 2 → Modal opens → Click "Go to Bottom" → Click "Accept and Continue"
8. Click the **Continue** button

**Expected Results:**
- All input fields accept the provided values
- PAN field becomes visible after selecting PAN radio
- Each consent modal opens, scrolls to bottom, and closes after acceptance
- Both checkboxes show ✅ checked state
- Continue button becomes active (dark blue / enabled)
- Clicking Continue triggers OTP screen or navigates to next step

---

### 2. Happy Path – Date of Birth Validation

#### 2.1 Complete Form Fill with DOB and Click Continue

**Steps:**
1. Navigate to the dashboard URL
2. Enter Mobile Number: `8096405721`
3. Enter `9905` in Last 4 Digits field
4. Click **Date of Birth** radio button
5. Enter a valid date in the DOB date picker
6. Accept both consent checkboxes (with modal handling)
7. Click **Continue**

**Expected Results:**
- DOB date picker appears after selecting DOB radio
- PAN input field is hidden
- Continue button enabled after consents accepted

---

### 3. Validation Method Toggle

#### 3.1 PAN Input Appears Only When PAN Radio is Selected

**Steps:**
1. Navigate to dashboard
2. Verify PAN input is initially hidden
3. Click **PAN** radio button
4. Verify PAN input is now visible

**Expected:** PAN field visible only after PAN radio selected

---

#### 3.2 DOB Input Appears Only When DOB Radio is Selected

**Steps:**
1. Navigate to dashboard
2. Click **Date of Birth** radio button
3. Verify DOB date picker appears
4. Verify PAN input is hidden

**Expected:** DOB picker visible; PAN field hidden

---

#### 3.3 Switching Between Validation Methods

**Steps:**
1. Select PAN → enter `AACPD1034L`
2. Switch to Date of Birth radio
3. Switch back to PAN radio

**Expected:** PAN field toggles correctly; verify input state (cleared or retained)

---

### 4. Consent Behavior

#### 4.1 Continue Button Disabled When No Consents Are Checked

**Steps:**
1. Fill all fields correctly (mobile, card digits, PAN)
2. Do NOT check either consent checkbox
3. Observe Continue button state

**Expected:** Continue button is **disabled**

---

#### 4.2 Continue Button Disabled With Only One Consent Checked

**Steps:**
1. Fill all fields correctly
2. Accept only Consent 1
3. Observe Continue button state

**Expected:** Continue button remains **disabled**

---

#### 4.3 Both Consents Checked → Continue Becomes Enabled

**Steps:**
1. Fill all fields correctly
2. Accept Consent 1 (via modal)
3. Accept Consent 2 (via modal)
4. Verify both checkboxes are checked
5. Observe Continue button state

**Expected:** Continue button becomes **enabled**

---

#### 4.4 Consent Modal – Scroll and Accept Flow

**Steps:**
1. Click Consent checkbox 1
2. Verify modal appears with consent text
3. Click "Go to Bottom"
4. Verify "Accept and Continue" button appears/enables
5. Click "Accept and Continue"
6. Verify modal closes and checkbox 1 is checked

**Expected:** Modal opens → scroll → accept → checkbox checked → modal closes

---

### 5. Field Validations

#### 5.1 Continue Disabled When Mobile Number is Empty

**Steps:**
1. Leave Mobile Number blank
2. Fill all other fields (card digits, PAN, consents)

**Expected:** Continue button disabled OR validation error shown

---

#### 5.2 Continue Disabled When Card Last 4 Digits Are Empty

**Steps:**
1. Fill Mobile Number: `8096405721`
2. Leave Last 4 Digits blank
3. Fill PAN and accept consents

**Expected:** Continue button disabled OR validation error shown

---

#### 5.3 Continue Disabled When PAN is Empty

**Steps:**
1. Fill Mobile Number and Card digits
2. Select PAN radio but leave PAN field empty
3. Accept consents

**Expected:** Continue button disabled

---

#### 5.4 Mobile Number Accepts Only 10 Digits

**Steps:**
1. Enter `12345` (5 digits) in Mobile Number field
2. Attempt to click Continue

**Expected:** Validation error shown or Continue stays disabled

---

#### 5.5 Last 4 Digits Accepts Only Numeric Input

**Steps:**
1. Enter `ABCD` (non-numeric) in Last 4 Digits field

**Expected:** Input is rejected or validation error shown

---

## Test Summary

| # | Scenario Group | Tests |
|---|---|---|
| 1 | Happy Path – PAN | 1 |
| 2 | Happy Path – DOB | 1 |
| 3 | Validation Method Toggle | 3 |
| 4 | Consent Behavior | 4 |
| 5 | Field Validations | 5 |
| **Total** | | **14** |

---

## Test Data

| Field | Value |
|---|---|
| Mobile Number | `8096405721` |
| Last 4 Card Digits | `9905` |
| PAN | `AACPD1034L` |
| Validation Method | `PAN` |

---

## Related Files

| File | Description |
|---|---|
| `pageObjects_ts/novopay/NovopayDashboardPage.ts` | Page Object Model |
| `tests/novopay.spec.ts` | Playwright Test Spec |
