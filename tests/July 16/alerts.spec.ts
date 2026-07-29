import { expect, test } from '@playwright/test';

// Base URL extracted as a constant to avoid repetition across tests
const URL = 'https://testautomationpractice.blogspot.com/';

test('simple alert', async ({ page }) => {

    await page.goto(URL);

    await page.locator("button:has-text('Simple Alert')").scrollIntoViewIfNeeded();

    // Use Promise.all to register the dialog listener and trigger the click simultaneously.
    // If waitForEvent() is called before click() sequentially (with await), there is a race
    // condition: on slow machines the dialog CDP event can arrive before the listener is fully
    // registered, causing the test to hang and time out intermittently.
    // Promise.all guarantees both are set up in the same tick, eliminating the race.
    const [dialog] = await Promise.all([
        page.waitForEvent('dialog'),                               // start listening for the dialog
        page.locator("button:has-text('Simple Alert')").click()   // trigger the dialog
    ]);

    expect(dialog.type()).toBe('alert');                       // verify it is a simple alert (not confirm/prompt)
    expect(dialog.message()).toBe('I am an alert box!');       // verify the alert message text
    await dialog.accept();                                     // simulates clicking the OK button
});


test('confirmation alert - dismiss', async ({ page }) => {

    await page.goto(URL);

    const [dialog] = await Promise.all([
        page.waitForEvent('dialog'),
        page.locator("button:has-text('Confirmation Alert')").click()
    ]);

    expect(dialog.type()).toBe('confirm');                     // confirm dialogs have OK and Cancel buttons
    expect(dialog.message()).toBe('Press a button!');          // verify the confirmation message
    await dialog.dismiss();                                    // simulates clicking the Cancel button

    // After dismissing, the page updates an element with id="demo" — assert its text
    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!');
});


test('confirmation alert - accept', async ({ page }) => {

    await page.goto(URL);

    const [dialog] = await Promise.all([
        page.waitForEvent('dialog'),
        page.locator("button:has-text('Confirmation Alert')").click()
    ]);

    expect(dialog.type()).toBe('confirm');
    await dialog.accept();                                     // simulates clicking the OK button

    // After accepting, assert the page reflects the OK action
    await expect(page.locator('#demo')).toHaveText('You pressed OK!');
});


test('prompt alert', async ({ page }) => {

    await page.goto(URL);

    const inputText = 'playwright is evolving faster';

    const [dialog] = await Promise.all([
        page.waitForEvent('dialog'),
        page.locator("button:has-text('Prompt Alert')").click()
    ]);

    expect(dialog.type()).toBe('prompt');                      // prompt dialogs accept text input from the user
    expect(typeof dialog.defaultValue()).toBe('string');       // defaultValue is always a string (possibly empty)
    await dialog.accept(inputText);                           // types the given text into the prompt and clicks OK

    // After accepting the prompt, assert the entered text appears on the page
    await expect(page.locator('#demo')).toContainText(inputText);
});


/*
---- page.once()/page.on() vs waitForEvent() ----

page.once('dialog', async (dialog) => { ... })
  - The callback is NOT awaited by the test runner.
  - Any expect() failures inside it are silently swallowed — the test will pass even if wrong.
  - Only safe to use when you have no assertions inside (e.g. just dialog.accept()).

page.waitForEvent('dialog')
  - Returns a Promise that is properly awaited in the test body.
  - Assertion failures are correctly reported as test failures.
  - Preferred whenever you need to assert dialog properties.
*/






