import{test} from '@playwright/test';

test('file upload', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#singleFileInput").scrollIntoViewIfNeeded();

    await page.waitForTimeout(5000);
    await page.setInputFiles("#singleFileInput","./tests/FilesToUpload/testFile.txt")
    await page.waitForTimeout(5000);
})

//to upload multiple files
test('multi file upload', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.evaluate(()=>{
        window.scrollBy(0,1600)
    })
    await page.waitForTimeout(3000)
    await page.setInputFiles("#multipleFilesInput",["./tests/FilesToUpload/testFile.txt","./tests/FilesToUpload/testDoc.txt"])
    await page.waitForTimeout(5000)

    //to remove files
    await page.waitForTimeout(5000)
    await page.setInputFiles("#multipleFilesInput",[])
    await page.waitForTimeout(5000);
})

//file upload using event handlers
test('multi file upload - event handlers', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.evaluate(()=>{
        window.scrollBy(0,1600)
    })

    const uploadFile = page.waitForEvent('filechooser')
    await page.locator('#multipleFilesInput').click()
    const upload = await uploadFile

    console.log(upload)
    
    await page.waitForTimeout(5000);
    upload.setFiles(["./tests/FilesToUpload/testDoc.txt","./tests/FilesToUpload/testFile.txt"])
    await page.waitForTimeout(5000);
})

// file upload using system file chooser dialog (filechooser event)
test('file upload - system file chooser', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Scroll to the single file input
    await page.locator("#singleFileInput").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);

    // Promise.all ensures we don't miss the filechooser event before clicking
    const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),   // Waits for the OS file chooser dialog to open
        page.locator('#singleFileInput').click() // Triggers the file chooser
    ]);

    console.log("FileChooser isMultiple:", fileChooser.isMultiple()); // false for single file input

    // Set the file via the file chooser (simulates selecting from OS dialog)
    await fileChooser.setFiles("./tests/FilesToUpload/testFile.txt");

    await page.waitForTimeout(5000);
})

// file upload using system file chooser dialog for multiple files
test('multi file upload - system file chooser', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Scroll to the multiple file input
    await page.evaluate(() => { window.scrollBy(0, 1600); });
    await page.waitForTimeout(2000);

    // Promise.all ensures we don't miss the filechooser event before clicking
    const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),       // Waits for the OS file chooser dialog to open
        page.locator('#multipleFilesInput').click() // Triggers the file chooser
    ]);

    console.log("FileChooser isMultiple:", fileChooser.isMultiple()); // true for multiple file input

    // NOTE: Playwright intercepts the OS file dialog before it appears on screen.
    // The dialog is NEVER actually shown - setFiles() fills it programmatically.
    // Adding a delay below simulates the time a user would take to browse and select files.
    await page.waitForTimeout(3000); // Simulates user browsing the OS file dialog

    // Set multiple files via the file chooser (simulates selecting from OS dialog)
    await fileChooser.setFiles([
        "./tests/FilesToUpload/testFile.txt",
        "./tests/FilesToUpload/testDoc.txt"
    ]);

    await page.waitForTimeout(5000);
})







// console.log ("start")
// console.log("file upload test started")

// setTimeout(()=>{
//     console.log("file upload test in progress")
// }, 3000)

// console.log("file upload test completed")
// console.log("end")