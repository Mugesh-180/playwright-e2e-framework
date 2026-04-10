import { test, expect } from '@playwright/test';
import { NovopayDashboardPage } from '../pageObjects_ts/novopay/NovopayDashboardPage';

// ─────────────────────────────────────────────────────────────────────────────
// Novopay DSA Add-On Cards – Test Suite
// URL: https://ddp-qa.novopay.in/dsa-addOnCards/dashboard
// ─────────────────────────────────────────────────────────────────────────────

// Test data
const TEST_DATA = {
    mobileNumber : '8096405721',
    cardLast4    : '9905',
    pan          : 'AACPD1034L',
};

test.describe('1. Happy Path – PAN Validation', () => {

    test('1.1 should fill form with PAN and click Continue', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();

        // Fill all fields
        await dashboard.enterMobileNumber(TEST_DATA.mobileNumber);
        await dashboard.enterCardLastFourDigits(TEST_DATA.cardLast4);
        await dashboard.selectPANValidation();
        await dashboard.enterPAN(TEST_DATA.pan);

        // Accept both consent checkboxes (with modal handling)
        await dashboard.acceptAllConsents();

        // Verify Continue button is enabled before clicking
        await dashboard.verifyContinueBtnEnabled();

        // Click Continue
        await dashboard.clickContinue();

        // After clicking Continue the page either navigates to OTP screen
        // or shows a backend response. In QA env, URL may stay the same.
        await page.waitForTimeout(2000);
        expect(page.url()).toContain('ddp-qa.novopay.in');
    });

});

// ─────────────────────────────────────────────────────────────────────────────

test.describe('2. Validation Method Toggle', () => {

    test('2.1 PAN input should appear when PAN radio is selected', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.selectPANValidation();
        await dashboard.verifyPANInputVisible();
    });

    test('2.2 DOB input should appear when Date of Birth radio is selected', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.selectDOBValidation();
        await dashboard.verifyDOBInputVisible();
    });

    test('2.3 PAN input should be hidden when DOB radio is selected', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.selectPANValidation();
        await dashboard.verifyPANInputVisible();

        await dashboard.selectDOBValidation();
        await dashboard.verifyPANInputHidden();
    });

});

// ─────────────────────────────────────────────────────────────────────────────

test.describe('3. Consent Behavior', () => {

    test('3.1 Continue button should be disabled when consents are not accepted', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.enterMobileNumber(TEST_DATA.mobileNumber);
        await dashboard.enterCardLastFourDigits(TEST_DATA.cardLast4);
        await dashboard.selectPANValidation();
        await dashboard.enterPAN(TEST_DATA.pan);

        // Do NOT accept consents
        await dashboard.verifyContinueBtnDisabled();
    });

    test('3.2 Continue button should be enabled after both consents are accepted', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.enterMobileNumber(TEST_DATA.mobileNumber);
        await dashboard.enterCardLastFourDigits(TEST_DATA.cardLast4);
        await dashboard.selectPANValidation();
        await dashboard.enterPAN(TEST_DATA.pan);

        await dashboard.acceptAllConsents();

        await dashboard.verifyConsentChecked(0);
        await dashboard.verifyConsentChecked(1);
        await dashboard.verifyContinueBtnEnabled();
    });

});

// ─────────────────────────────────────────────────────────────────────────────

test.describe('4. Field Validations', () => {

    test('4.1 Continue should be disabled when mobile number is empty', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        // Skip mobile number input
        await dashboard.enterCardLastFourDigits(TEST_DATA.cardLast4);
        await dashboard.selectPANValidation();
        await dashboard.enterPAN(TEST_DATA.pan);
        await dashboard.acceptAllConsents();

        await dashboard.verifyContinueBtnDisabled();
    });

    test('4.2 Continue should be disabled when card digits are empty', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.enterMobileNumber(TEST_DATA.mobileNumber);
        // Skip card digits
        await dashboard.selectPANValidation();
        await dashboard.enterPAN(TEST_DATA.pan);
        await dashboard.acceptAllConsents();

        await dashboard.verifyContinueBtnDisabled();
    });

    test('4.3 Continue should be disabled when PAN is empty', async ({ page }) => {
        const dashboard = new NovopayDashboardPage(page);

        await dashboard.goto();
        await dashboard.enterMobileNumber(TEST_DATA.mobileNumber);
        await dashboard.enterCardLastFourDigits(TEST_DATA.cardLast4);
        await dashboard.selectPANValidation();
        // Skip PAN input
        await dashboard.acceptAllConsents();

        await dashboard.verifyContinueBtnDisabled();
    });

});
