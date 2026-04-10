import { Page, Locator, expect } from '@playwright/test';

/**
 * CheckoutPage – GreenKart cart detail page
 * URL: https://rahulshettyacademy.com/seleniumPractise/#/cart
 */
export class CheckoutPage {
    readonly page: Page;

    // ── Cart table ────────────────────────────────────────────────────────────
    readonly cartRows: Locator;

    // ── Promo code ────────────────────────────────────────────────────────────
    readonly promoCodeInput: Locator;
    readonly applyPromoBtn: Locator;
    readonly promoMessage: Locator;

    // ── Order summary ─────────────────────────────────────────────────────────
    readonly noOfItemsValue: Locator;
    readonly totalAmountValue: Locator;
    readonly discountValue: Locator;
    readonly totalAfterDiscountValue: Locator;

    // ── Actions ──────────────────────────────────────────────────────────────
    readonly placeOrderBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Cart table
        this.cartRows = page.locator('tbody tr');

        // Promo
        this.promoCodeInput = page.locator('input[placeholder="Enter promo code"]');
        this.applyPromoBtn  = page.locator('button', { hasText: 'Apply' });
        this.promoMessage   = page.locator('.promoCode');

        // Order summary labels (right-hand card)
        this.noOfItemsValue          = page.locator('tr:has-text("No. of Items") td').last();
        this.totalAmountValue        = page.locator('tr:has-text("Total Amount") td').last();
        this.discountValue           = page.locator('tr:has-text("Discount") td').last();
        this.totalAfterDiscountValue = page.locator('tr:has-text("Total After Discount") td').last();

        // Actions
        this.placeOrderBtn = page.locator('button', { hasText: 'Place Order' });
    }

    // ── Promo code ────────────────────────────────────────────────────────────

    async applyPromoCode(code: string): Promise<void> {
        await this.promoCodeInput.fill(code);
        await this.applyPromoBtn.click();
        await this.promoMessage.waitFor({ state: 'visible' });
    }

    async getPromoMessage(): Promise<string> {
        return (await this.promoMessage.textContent())?.trim() ?? '';
    }

    // ── Order summary getters ─────────────────────────────────────────────────

    async getNoOfItems(): Promise<number> {
        const text = await this.noOfItemsValue.textContent();
        return parseInt(text?.trim() ?? '0', 10);
    }

    async getTotalAmount(): Promise<number> {
        const text = await this.totalAmountValue.textContent();
        return parseFloat(text?.replace(/[^\d.]/g, '') ?? '0');
    }

    async getDiscount(): Promise<number> {
        const text = await this.discountValue.textContent();
        return parseFloat(text?.replace(/[^\d.]/g, '') ?? '0');
    }

    async getTotalAfterDiscount(): Promise<number> {
        const text = await this.totalAfterDiscountValue.textContent();
        return parseFloat(text?.replace(/[^\d.]/g, '') ?? '0');
    }

    // ── Cart table helpers ────────────────────────────────────────────────────

    /**
     * Returns the table row locator for a specific product.
     */
    getCartRow(productName: string): Locator {
        return this.cartRows.filter({ hasText: productName });
    }

    async getCartRowCount(): Promise<number> {
        return await this.cartRows.count();
    }

    // ── Navigation ───────────────────────────────────────────────────────────

    async placeOrder(): Promise<void> {
        await this.placeOrderBtn.click();
    }

    // ── Assertions ───────────────────────────────────────────────────────────

    async verifyProductInCart(productName: string): Promise<void> {
        await expect(this.getCartRow(productName)).toBeVisible();
    }

    async verifyPromoApplied(): Promise<void> {
        const msg = await this.getPromoMessage();
        expect(msg.toLowerCase()).toContain('applied');
    }

    async verifyPromoInvalid(): Promise<void> {
        const msg = await this.getPromoMessage();
        expect(msg.toLowerCase()).toContain('invalid');
    }

    async verifyDiscountIs10Percent(): Promise<void> {
        const total    = await this.getTotalAmount();
        const afterDisc = await this.getTotalAfterDiscount();
        const expected = parseFloat((total * 0.90).toFixed(2));
        expect(afterDisc).toBeCloseTo(expected, 1);
    }
}
