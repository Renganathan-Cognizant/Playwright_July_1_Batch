import { Page, Locator } from '@playwright/test';

export class GoogleSearchPage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly searchResults: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.locator('textarea[name="q"]');
        this.searchButton = page.getByRole('button', { name: 'Google Search' }).first();
        this.searchResults = page.locator('#search');
    }

    async goto() {
        await this.page.goto('https://www.google.com');
    }

    async search(query: string) {
        await this.searchBox.fill(query);
        await this.searchBox.press('Enter');
    }

    async getPageTitle(): Promise<string> {
        return this.page.title();
    }
}
