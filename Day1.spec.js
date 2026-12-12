const {test} = require('@playwright/test');

test('Browser Context Plawright test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
});

//the above method is for to give cookies with new tab we can skip if we are using new tab without any cookies by fixtures called page

test.only('Page Plawright test', async ({page})=>  //Only will run that file only
{
 
    await page.goto("https://google.com");
});
