import { test } from '@playwright/test';

test("download file event handler",async({page})=>{
    await page.goto ("https://testautomationpractice.blogspot.com/p/download-files_25.html")

    //await page.type("#textbox","hi")
    await page.locator("#inputText").pressSequentially("Welcome playwright")
    await page.waitForTimeout(1000)

    await page.click('#generateTxt')
    
    const download = page.waitForEvent('download')
    await page.locator("#txtDownloadLink").click()
    const File = await download

    await File.saveAs("Download File/"+File.suggestedFilename())
})

