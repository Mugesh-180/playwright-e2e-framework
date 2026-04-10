import { Page, Locator, expect } from '@playwright/test';

/**
 * NovopayDashboardPage – DSA Add-On Cards landing form
 * URL: https://ddp-qa.novopay.in/dsa-addOnCards/dashboard
 */
export class NovopayDashboardPage {
    readonly page: Page;

    // ── Form fields ───────────────────────────────────────────────────────────
    readonly mobileInput: Locator;
    readonly cardLastFourInput: Locator;
    readonly panRadioBtn: Locator;
    readonly dobRadioBtn: Locator;
    readonly panInput: Locator;
    readonly dobInput: Locator;

    // ── Consents ──────────────────────────────────────────────────────────────
    readonly consentCheckbox1: Locator;
    readonly consentCheckbox2: Locator;

    // ── Consent modal ─────────────────────────────────────────────────────────
    readonly consentModalGoToBottom: Locator;
    readonly consentModalAcceptBtn: Locator;

    // ── Actions ──────────────────────────────────────────────────────────────
    readonly continueBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Inputs (IDs confirmed from live DOM inspection)
        this.mobileInput       = page.locator('input#_r_2_');
        this.cardLastFourInput = page.locator('input#_r_3_');
        this.panInput          = page.locator('input#_r_9_');
        this.dobInput          = page.locator('input#_r_6_');

        // Radio buttons – located via label text
        this.panRadioBtn = page.locator('label', { hasText: 'PAN' }).locator('input[type="radio"]');
        this.dobRadioBtn = page.locator('label', { hasText: 'Date of Birth' }).locator('input[type="radio"]');

        // Consent checkboxes (first two on the page)
        this.consentCheckbox1 = page.locator('input[type="checkbox"]').nth(0);
        this.consentCheckbox2 = page.locator('input[type="checkbox"]').nth(1);

        // Consent modal buttons
        this.consentModalGoToBottom = page.locator('button', { hasText: 'Go to Bottom' });
        this.consentModalAcceptBtn  = page.locator('button', { hasText: 'Accept and Continue' });

        // Continue button
        this.continueBtn = page.locator('button.MuiButton-contained', { hasText: 'Continue' });
    }

    // ── Navigation ───────────────────────────────────────────────────────────

    async goto(): Promise<void> {
        await this.page.goto('https://ddp-qa.novopay.in/dsa-addOnCards/dashboard');
        await this.mobileInput.waitFor({ state: 'visible' });
    }

    // ── Form helpers ──────────────────────────────────────────────────────────

    async enterMobileNumber(mobile: string): Promise<void> {
        await this.mobileInput.fill(mobile);
    }

    async enterCardLastFourDigits(digits: string): Promise<void> {
        await this.cardLastFourInput.fill(digits);
    }

    async selectPANValidation(): Promise<void> {
        await this.panRadioBtn.click();
    }

    async selectDOBValidation(): Promise<void> {
        await this.dobRadioBtn.click();
    }

    async enterPAN(pan: string): Promise<void> {
        await this.panInput.waitFor({ state: 'visible' });
        await this.panInput.fill(pan);
    }

    async enterDOB(dob: string): Promise<void> {
        await this.dobInput.waitFor({ state: 'visible' });
        await this.dobInput.fill(dob);
    }

    // ── Consent handling ──────────────────────────────────────────────────────

    async acceptConsent(checkboxIndex: 0 | 1): Promise<void> {
        const checkbox = this.page.locator('input[type="checkbox"]').nth(checkboxIndex);
        // Step 1: Click the checkbox (force true prevents accidental page jumping)
        await checkbox.click({ force: true });

        const modalVisible = await this.consentModalGoToBottom
            .waitFor({ state: 'visible', timeout: 3000 })
            .then(() => true)
            .catch(() => false);

        if (modalVisible) {
            // Step 2: Click 'Go to Bottom' directly without letting Playwright try to auto-scroll the page
            await this.consentModalGoToBottom.click({ force: true });
            
            // Wait for the smooth scroll animation of the modal to finish
            await this.page.waitForTimeout(1000); 

            // Step 3: Accept the consent
            await this.consentModalAcceptBtn.waitFor({ state: 'visible' });
            await this.consentModalAcceptBtn.click({ force: true });
            
            // Wait for modal to disappear
            await this.consentModalAcceptBtn.waitFor({ state: 'hidden' });
            await this.page.waitForTimeout(500);
        }
    }

    async acceptAllConsents(): Promise<void> {
        await this.acceptConsent(0);
        await this.acceptConsent(1);
    }

    // ── Continue ──────────────────────────────────────────────────────────────

    async clickContinue(): Promise<void> {
        await this.continueBtn.click();
    }

    // ── Full flow ─────────────────────────────────────────────────────────────

    async fillFormWithPAN(mobile: string, cardLast4: string, pan: string): Promise<void> {
        await this.enterMobileNumber(mobile);
        await this.enterCardLastFourDigits(cardLast4);
        await this.selectPANValidation();
        await this.enterPAN(pan);
        await this.acceptAllConsents();
    }

    // ── Assertions ───────────────────────────────────────────────────────────

    async verifyContinueBtnEnabled(): Promise<void> {
        await expect(this.continueBtn).toBeEnabled();
    }

    async verifyContinueBtnDisabled(): Promise<void> {
        await expect(this.continueBtn).toBeDisabled();
    }

    async verifyPANInputVisible(): Promise<void> {
        await expect(this.panInput).toBeVisible();
    }

    async verifyPANInputHidden(): Promise<void> {
        await expect(this.panInput).toBeHidden();
    }

    async verifyDOBInputVisible(): Promise<void> {
        await expect(this.dobInput).toBeVisible();
    }

    async verifyConsentChecked(index: 0 | 1): Promise<void> {
        const checkbox = this.page.locator('input[type="checkbox"]').nth(index);
        await expect(checkbox).toBeChecked();
    }
}
