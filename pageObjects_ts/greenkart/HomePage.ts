import { Page, Locator, expect } from '@playwright/test';

/**
 * HomePage – GreenKart product listing & search page
 * URL: https://rahulshettyacademy.com/seleniumPractise/#/
 */
export class HomePage {
    readonly page: Page;

    // ── Header ──────────────────────────────────────────────────────────────
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly cartIcon: Locator;
    readonly cartItemCount: Locator;
    readonly cartTotalPrice: Locator;
    readonly topDealsLink: Locator;

    // ── Product grid ─────────────────────────────────────────────────────────
    readonly productCards: Locator;
    readonly addToCartButtons: Locator;

    // ── Mini-cart (dropdown) ─────────────────────────────────────────────────
    readonly miniCartItems: Locator;
    readonly miniCartRemoveButtons: Locator;
    readonly proceedToCheckoutBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Header
        this.searchInput    = page.locator('input.search-keyword');
        this.searchButton   = page.locator('button.search-button');
        this.cartIcon       = page.locator('img[alt="Cart"]');
        this.cartItemCount  = page.locator('.cart-info table tr td').nth(0);
        this.cartTotalPrice = page.locator('.cart-info table tr td').nth(1);
        this.topDealsLink   = page.locator('a', { hasText: 'Top Deals' });

        // Product grid
        this.productCards     = page.locator('.products .product');
        this.addToCartButtons = page.locator('button.btn-info');

        // Mini-cart
        this.miniCartItems         = page.locator('.cart-preview .product-name');
        this.miniCartRemoveButtons = page.locator('.cart-preview .remove');
        this.proceedToCheckoutBtn  = page.locator('button', { hasText: 'PROCEED TO CHECKOUT' });
    }

    // ── Navigation ───────────────────────────────────────────────────────────

    async goto(): Promise<void> {
        await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    }

    // ── Search ───────────────────────────────────────────────────────────────

    async searchProduct(productName: string): Promise<void> {
        await this.searchInput.clear();
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async clearSearch(): Promise<void> {
        await this.searchInput.clear();
        await this.searchButton.click();
    }

    // ── Product helpers ──────────────────────────────────────────────────────

    /**
     * Returns the card Locator for a specific product by its displayed name.
     * e.g. getProductCard('Tomato - 1 Kg')
     */
    getProductCard(productName: string): Locator {
        return this.page.locator('.product', { hasText: productName });
    }

    async getProductCount(): Promise<number> {
        return await this.productCards.count();
    }

    // ── Quantity controls ────────────────────────────────────────────────────

    async incrementQuantity(productName: string, times: number = 1): Promise<void> {
        const card = this.getProductCard(productName);
        for (let i = 0; i < times; i++) {
            await card.locator('button', { hasText: '+' }).click();
        }
    }

    async decrementQuantity(productName: string, times: number = 1): Promise<void> {
        const card = this.getProductCard(productName);
        for (let i = 0; i < times; i++) {
            await card.locator('button', { hasText: '-' }).click();
        }
    }

    async getQuantityValue(productName: string): Promise<number> {
        const card = this.getProductCard(productName);
        const value = await card.locator('input.quantity').inputValue();
        return parseInt(value, 10);
    }

    // ── Cart actions ─────────────────────────────────────────────────────────

    async addToCart(productName: string): Promise<void> {
        const card = this.getProductCard(productName);
        await card.locator('button.btn-info').click();
        // Wait for button to briefly show "ADDED" and settle
        await this.page.waitForTimeout(500);
    }

    async getHeaderCartCount(): Promise<number> {
        const text = await this.cartItemCount.textContent();
        return parseInt(text?.trim() ?? '0', 10);
    }

    async getHeaderCartPrice(): Promise<number> {
        const text = await this.cartTotalPrice.textContent();
        // Strip currency symbol and parse
        return parseFloat(text?.replace(/[^\d.]/g, '') ?? '0');
    }

    // ── Mini-cart ─────────────────────────────────────────────────────────────

    async openMiniCart(): Promise<void> {
        await this.cartIcon.click();
        await this.proceedToCheckoutBtn.waitFor({ state: 'visible' });
    }

    async removeItemFromMiniCart(productName: string): Promise<void> {
        await this.page.locator('.cart-preview .product-name', { hasText: productName })
            .locator('..').locator('.remove').click();
    }

    async proceedToCheckout(): Promise<void> {
        await this.proceedToCheckoutBtn.click();
    }

    // ── Assertions ───────────────────────────────────────────────────────────

    async verifyProductVisible(productName: string): Promise<void> {
        await expect(this.getProductCard(productName)).toBeVisible();
    }

    async verifyProductNotVisible(productName: string): Promise<void> {
        await expect(this.getProductCard(productName)).toBeHidden();
    }

    async verifyCartCount(expected: number): Promise<void> {
        await expect(this.cartItemCount).toContainText(expected.toString());
    }
}
