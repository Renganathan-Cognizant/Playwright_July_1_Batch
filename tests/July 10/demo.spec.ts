import {chromium, test} from '@playwright/test';  

test('kick start', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    await page1.goto('https://www.google.com/')
    await page2.goto('https://www.bing.com/')
})

test('kick start_2', async () => {
    const browser = await chromium.launch();

    const admin = await browser.newContext();
    const customer = await browser.newContext();

    const adminPage = await admin.newPage()
    await adminPage.goto('https://gmail.com')

    const customerPage = await customer.newPage()
    await customerPage.goto('https://msn.com')
    
    //customerPage.getByRole('')
    
})