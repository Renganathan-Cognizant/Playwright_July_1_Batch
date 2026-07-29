import {expect, test} from '@playwright/test';

test('radiobutton', async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    //await page.locator('#male').check();
    await expect(page.locator('#male')).toBeChecked();
    await expect(page.locator('#female')).not.toBeChecked();
})

test('http',async({browser})=>{
    const context = await browser.newContext({
        httpCredentials:{
            username:'admin',
            password:'admin',
        }
    })
    const page = await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/digest_auth')
    await page.waitForTimeout(5000)
})