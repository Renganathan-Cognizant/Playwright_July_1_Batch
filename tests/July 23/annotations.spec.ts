import { expect, test } from '@playwright/test';

const URL = 'https://testautomationpractice.blogspot.com/';

// ============================================================
// 1. test.skip() — Skip a test for a specific condition
//    USE CASE: Feature not supported on a certain browser
// ============================================================
test('skip - skip on chromium browser', async ({ page, browserName }) => {

    // Logical: Radio button test is only relevant on Firefox/WebKit
    test.skip(browserName === 'chromium', 'Radio button UI broken on Chromium - tracked in BUG-101');

    await page.goto(URL);
    await page.locator('#male').check();
    await expect(page.locator('#male')).toBeChecked();
    await expect(page.locator('#female')).not.toBeChecked();
});


// ============================================================
// 2. test.fixme() — Mark test as broken, skip with a reason
//    USE CASE: Known bug raised, test shouldn't block the pipeline
// ============================================================
test('fixme - known bug on female radio button', async ({ page }) => {

    // Logical: Bug raised BUG-202 - female radio button not selectable
    test.fixme(true, 'BUG-202: Female radio button click is flaky — fix in next sprint');

    await page.goto(URL);
    await page.locator('#female').check();
    await expect(page.locator('#female')).toBeChecked();
});


// ============================================================
// 3. test.slow() — Triples the default timeout (3 × timeout)
//    USE CASE: Page has heavy animations, ads, or lazy-loaded content
// ============================================================
test('slow - heavy page with ads and dynamic content', async ({ page }) => {

    // Logical: Blog page loads many ad widgets - needs more time
    test.slow();

    await page.goto(URL);
    await page.waitForLoadState('networkidle'); // wait for all network calls to finish

    await page.locator('#male').check();
    await expect(page.locator('#male')).toBeChecked();
    console.log('✅ Page loaded fully even with heavy content');
});


// ============================================================
// 4. test.fail() — Marks test as "expected to fail"
//    USE CASE: Confirms a known bug still exists (regression guard)
//    If the test PASSES, Playwright will report it as UNEXPECTED PASS
// ============================================================
test('fail - expected failure due to unchecked radio', async ({ page }) => {

    // Logical: We expect this assertion to fail because #male is never checked
    test.fail(true, 'BUG-303: Radio button auto-check on page load is broken');

    await page.goto(URL);
    await page.locator('#male').scrollIntoViewIfNeeded();
    // Intentionally NOT checking the radio — assertion below will fail as expected
    await expect(page.locator('#male')).toBeChecked();
});


// ============================================================
// 5. test.setTimeout() — Override timeout for a single test
//    USE CASE: A specific test needs a custom timeout, not test.slow()
// ============================================================
test('setTimeout - custom timeout for a long form submission', async ({ page }) => {

    test.setTimeout(20000); // 20 seconds for this test only

    await page.goto(URL);
    await page.locator('#male').check();
    await expect(page.locator('#male')).toBeChecked();
    console.log('✅ Test ran with a custom 20s timeout');
});


// ============================================================
// 6. test.info() — Attach metadata, screenshots, and custom info
//    USE CASE: Add runtime data to the HTML report for debugging
// ============================================================
test('test.info - attach metadata and screenshot to report', async ({ page }) => {

    await page.goto(URL);
    await page.locator('#male').check();
    await expect(page.locator('#male')).toBeChecked();

    // Attach a screenshot to the HTML report for visual evidence
    const screenshot = await page.screenshot();
    await test.info().attach('Radio Button Screenshot', {
        body: screenshot,
        contentType: 'image/png',
    });

    // Add custom annotations visible in the HTML report
    test.info().annotations.push(
        { type: 'TestOwner', description: 'Playwright Batch July' },
        { type: 'TestEnvironment', description: 'QA' },
        { type: 'JIRA', description: 'PROJ-456' }
    );

    console.log(`📋 Test Title : ${test.info().title}`);
    console.log(`📋 Test Status: ${test.info().status}`);
    console.log(`📋 Retry Count: ${test.info().retry}`);
});


// ============================================================
// 7. test.describe() with beforeEach + afterEach hooks + annotations
//    USE CASE: Grouping related tests with shared setup/teardown
// ============================================================
test.describe('Radio Button Tests - Grouped with Hooks', () => {

    // Runs before every test inside this describe block
    test.beforeEach(async ({ page }) => {
        await page.goto(URL);
        await page.waitForLoadState('domcontentloaded');
        console.log('🔧 beforeEach: Navigated to test page');
    });

    // Runs after every test inside this describe block
    test.afterEach(async ({ page }, testInfo) => {
        // Attach screenshot on test FAILURE automatically
        if (testInfo.status !== testInfo.expectedStatus) {
            const screenshot = await page.screenshot({ fullPage: true });
            await testInfo.attach('Failure Screenshot', {
                body: screenshot,
                contentType: 'image/png',
            });
            console.log(`❌ Test "${testInfo.title}" failed — screenshot attached`);
        }
    });

    test('check male radio button', async ({ page }) => {
        await page.locator('#male').check();
        await expect(page.locator('#male')).toBeChecked();
        await expect(page.locator('#female')).not.toBeChecked();
    });

    test('check female radio button', async ({ page }) => {
        await page.locator('#female').check();
        await expect(page.locator('#female')).toBeChecked();
        await expect(page.locator('#male')).not.toBeChecked();
    });

    // skip — skip a single test inside a describe group
    test.skip('check both radio buttons simultaneously - not supported', async ({ page }) => {
        // Logical: HTML radio buttons are mutually exclusive — this test is invalid
        await page.locator('#male').check();
        await page.locator('#female').check();
        await expect(page.locator('#male')).toBeChecked(); // will never be true
    });
});


// ============================================================
// 8. Conditional skip based on environment variable
//    USE CASE: Skip smoke tests in local dev, run only in CI
// ============================================================
test('skip - run only in CI environment', async ({ page }) => {

    test.skip(process.env.CI !== 'true', 'Skipped locally — runs only in CI pipeline');

    await page.goto(URL);
    await expect(page).toHaveTitle('Automation Testing Practice');
    console.log('✅ Running in CI — smoke check passed');
});




