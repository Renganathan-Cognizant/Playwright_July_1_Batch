import { test, expect } from '@playwright/test';
import { GoogleSearchPage } from './pages/GoogleSearchPage';

test.describe('Google Search Tests', () => {

    test('search for Playwright testing and verify results title', async ({ page }) => {
        const googleSearchPage = new GoogleSearchPage(page);

        // Step 1: Navigate to Google
        await googleSearchPage.goto();

        // Step 2: Search for "Playwright testing"
        await googleSearchPage.search('Playwright testing');

        // Step 3: Wait for results page to load
        await page.waitForLoadState('domcontentloaded');

        // Step 4: Verify the results page title contains "Playwright"
        const title = await googleSearchPage.getPageTitle();
        console.log('Page Title:', title);
        expect(title).toContain('Playwright');
    });

});
