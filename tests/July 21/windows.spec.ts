import {test,chromium, expect} from '@playwright/test';

test('New page', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();

    const page2 = await context.newPage();


    //reference for getting no of pages
    const totalpage=context.pages();
    // console.log(totalpage) //array of pages
    console.log(totalpage.length)//number of pages active

    await page1.goto('https://testautomationpractice.blogspot.com/')

    await expect(page1).toHaveTitle('Automation Testing Practice')
    //await expect(page1).to

    await page2.goto('https://ui.vision/demo/webtest/frames')

    await page1.bringToFront()
    await page1.waitForTimeout(5000)

    await page2.bringToFront()
    await page2.waitForTimeout(5000)
})

test('multitab - context', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //preparing listener before click
    const pagepromise = context.waitForEvent('page'); //waits for a new page 
    // to open and returns a promise that resolves to the new page object when the event occurs.

    await page.getByText('OrangeHRM, INC').click(); //clicking on the link will open a new page

    const newpage = await pagepromise//waits for the promise to resolve and 
    // assigns the new page object to the variable newpage


    expect(newpage).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM")
    await newpage.getByRole('button',{name:'Allow All'}).click();
    await newpage.getByPlaceholder('Your email address').fill("HI")
    await newpage.waitForTimeout(3000)

})

test('multitab - promise', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//-----------------------------------------------------------------------
    //Runs multiple asynchronous operations in parallel and waits for all of them to complete.
    //Destructures the result of Promise.all
    //array destructuring
    //promise.all()
    //[Object, object]
    const [multipage] = await Promise.all([ //waits for a new page to open and clicks on the link in parallel
        context.waitForEvent('page'),
        await page.getByText('OrangeHRM, INC').click() //clicking on the link will open a new page and wait for 
        // the page event to occur, which indicates that a new page has been opened. 
        // The result of the Promise.all is an array containing the new page object, 
        // which is destructured to assign it to the variable multipage.
    ])
//-----------------------------------------------------------------------
    //if we click a link and it opens three tabs
    //fixed tabs that we know howmany tabs will open

    const [page1,page2,page3] = await Promise.all([ 
        context.waitForEvent('page'),
        context.waitForEvent('page'),
        context.waitForEvent('page'),
        await page.getByText('OrangeHRM, INC').click()
    ])

    await page1.waitForLoadState();
    await page2.waitForLoadState();
    await page3.waitForLoadState();

//-----------------------------------------------------------------------

    //if we dont know how many tabs will open

    await page.getByText('OrangeHRM, INC').click()

    await page.waitForTimeout(1000) //wait for 2 seconds to allow the new page to open

    const pages = context.pages()

    console.log("No of pages: " + pages.length) // [object object],[object object] - array of page objects

    for (const p of pages) {
        console.log("Page title: " + await p.title())
    }

    //-----------------------------------------------------------------------

    console.log("multipage: " + multipage) //[object object] - page object
    await multipage.waitForLoadState(); //waits for the page to load completely
    await multipage.getByRole('button',{name:'Allow All'}).click();

    //to find the number of pages openend
    const totalpage = multipage.context().pages() //active tabs
    console.log("totalpage: " + totalpage) // [object object],[object object] - array of page objects
    console.log("total page length: "+totalpage.length) //2

    //to get the url of the open pages
    totalpage.forEach((url)=>{
        console.log("URL of active pages: " +url.url())
    })

    //to access element in the webpage
        let webpage;

        for(let i=0;i< await totalpage.length; i++){

            const title = await totalpage[i].title()
            if (title == "Human Resources Management Software | HRMS | OrangeHRM")
            {
                webpage = totalpage[i]
            }
        }
        await webpage.getByPlaceholder("Your email address").fill("HI Batch")
        await webpage.waitForTimeout(2000)
})
 
// test.only('Launch Chrome', async({page}) => {
 
//     await page.goto("https://playwright.dev/docs/actionability/");
    
//     //await page.waitForLoadState();
//     await page.mouse.up();
//     // await page.pause();
//     await page.locator('h2#editable').scrollIntoViewIfNeeded();
//     await page.waitForTimeout(2000);
//     // await page.getByText('Playwright Test').scrollIntoViewIfNeeded();
//     // await page.waitForTimeout(3000);
//     // await page.getByRole('link',{name : 'Testing documentation'}).click();
//     // await page.waitForTimeout(3000);
   
// })






// const [page1,page2,page3] = await Promise.all([ 
//         context.waitForEvent('page'),
//         context.waitForEvent('page'),
//         context.waitForEvent('page'),
//         await page.getByText('OrangeHRM, INC').click()

//     ])

//     await page1.waitForLoadState();
//     await page2.waitForLoadState();
//     await page3.waitForLoadState();