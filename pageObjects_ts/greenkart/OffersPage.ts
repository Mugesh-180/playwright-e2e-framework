import { Page, Locator, expect, BrowserContext } from '@playwright/test';

/**
 * OffersPage – GreenKart Top Deals page
 * URL: https://rahulshettyacademy.com/seleniumPractise/#/offers
 * NOTE: This page opens in a NEW TAB. Use OffersPage.open(context) to get the handle.
 */
export class OffersPage {
    readonly page: Page;

    readonly searchInput: Locator;
    readonly pageSizeDropdown: Locator;
    readonly tableRows: Locator;
    readonly nextPageBtn: Locator;
    readonly prevPageBtn: Locator;
    readonly firstPageBtn: Locator;
    readonly lastPageBtn: Locator;
    readonly paginationActive: Locator;
    readonly datePicker: Locator;

    constructor(page: Page) {
        this.page = page;

        this.searchInput      = page.locator('input[type="search"]');
        this.pageSizeDropdown = page.locator('select[name*="DataTables"]');
        this.tableRows        = page.locator('table tbody tr');
        this.nextPageBtn      = page.locator('#offerList_next');
        this.prevPageBtn      = page.locator('#offerList_previous');
        this.firstPageBtn     = page.locator('#offerList_first');
        this.lastPageBtn      = page.locator('#offerList_last');
        this.paginationActive = page.locator('#offerList_paginate .paginate_button.current');
        this.datePicker       = page.locator('input[placeholder="Select Date"]');
    }

    // ── Factory: open in new tab ─────────────────────────────────────────────

    /**
     * Clicks "Top Deals" on an existing page and waits for the new tab.
     * Returns an OffersPage bound to the new tab.
     */
    static async openViaNavLink(context: BrowserContext, sourcePage: Page): Promise<OffersPage> {
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            sourcePage.locator('a', { hasText: 'Top Deals' }).click(),
        ]);
        await newPage.waitForLoadState('networkidle');
        return new OffersPage(newPage);
    }

    // ── Search ───────────────────────────────────────────────────────────────

    async searchItem(itemName: string): Promise<void> {
        await this.searchInput.fill(itemName);
    }

    async clearSearch(): Promise<void> {
        await this.searchInput.clear();
    }

    // ── Page size ─────────────────────────────────────────────────────────────

    async setPageSize(size: '5' | '10' | '20'): Promise<void> {
        await this.pageSizeDropdown.selectOption(size);
        await this.page.waitForTimeout(300);
    }

    // ── Pagination ────────────────────────────────────────────────────────────

    async goToNextPage(): Promise<void> {
        await this.nextPageBtn.click();
        await this.page.waitForTimeout(300);
    }

    async goToPrevPage(): Promise<void> {
        await this.prevPageBtn.click();
        await this.page.waitForTimeout(300);
    }

    async getActivePage(): Promise<string> {
        return (await this.paginationActive.textContent())?.trim() ?? '';
    }

    // ── Column sorting ────────────────────────────────────────────────────────

    async sortByColumn(columnHeader: string): Promise<void> {
        await this.page.locator('th', { hasText: columnHeader }).click();
        await this.page.waitForTimeout(300);
    }

    // ── Date picker ──────────────────────────────────────────────────────────

    async selectDate(dateValue: string): Promise<void> {
        // dateValue in format YYYY-MM-DD or locale format accepted by the app
        await this.datePicker.fill(dateValue);
    }

    async getSelectedDate(): Promise<string> {
        return await this.datePicker.inputValue();
    }

    // ── Assertions ───────────────────────────────────────────────────────────

    async verifyRowCount(expected: number): Promise<void> {
        await expect(this.tableRows).toHaveCount(expected);
    }

    async verifyRowVisible(itemName: string): Promise<void> {
        await expect(this.tableRows.filter({ hasText: itemName })).toBeVisible();
    }

    async verifyTableRowCountAtMost(max: number): Promise<void> {
        const count = await this.tableRows.count();
        expect(count).toBeLessThanOrEqual(max);
    }
}
