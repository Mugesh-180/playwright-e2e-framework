import { Page, Locator, expect } from '@playwright/test';

/**
 * OrderConfirmationPage – GreenKart country selection & order confirmation
 * URL: https://rahulshettyacademy.com/seleniumPractise/#/country
 */
export class OrderConfirmationPage {
    readonly page: Page;

    readonly countryDropdown: Locator;
    readonly termsCheckbox: Locator;
    readonly proceedBtn: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.countryDropdown = page.locator('select.form-control');
        this.termsCheckbox   = page.locator('input[type="checkbox"]');
        this.proceedBtn      = page.locator('button', { hasText: 'Proceed' });
        this.successMessage  = page.locator('.thank-you');
    }

    // ── Actions ──────────────────────────────────────────────────────────────

    async selectCountry(countryName: string): Promise<void> {
        await this.countryDropdown.selectOption({ label: countryName });
    }

    async acceptTermsAndConditions(): Promise<void> {
        if (!(await this.termsCheckbox.isChecked())) {
            await this.termsCheckbox.check();
        }
    }

    async proceed(): Promise<void> {
        await this.proceedBtn.click();
    }

    /**
     * Full happy-path: select country + accept T&C + click Proceed
     */
    async completeOrder(countryName: string = 'India'): Promise<void> {
        await this.selectCountry(countryName);
        await this.acceptTermsAndConditions();
        await this.proceed();
    }

    // ── Assertions ───────────────────────────────────────────────────────────

    async verifyOrderSuccess(): Promise<void> {
        await expect(this.successMessage).toBeVisible();
        await expect(this.successMessage).toContainText('Thank you');
    }

    async verifyProceedBtnDisabled(): Promise<void> {
        await expect(this.proceedBtn).toBeDisabled();
    }
}
