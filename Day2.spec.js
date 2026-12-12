const {test, expect} = require('@playwright/test');

test.only('Browser Context Plawright test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await page.locator('input#username').fill("rahulshetty");
    await page.locator('input#password').fill("learning");
    await page.locator("[name='signin']").click();
});

//the above method is for to give cookies with new tab we can skip if we are using new tab without any cookies by fixtures called page

test('Page Plawright test', async ({page})=>  //test.Only will run that file only
{
 
    await page.goto("https://google.com");
    console.log(await page.title());    //checking page title
    await expect(page).toHaveTitle("Google");   //to check page title matches
    
});


// If Id is present
// CSS
// If class attribute is present
// CSS
// Write css based on any Attribute
// css -> [attribute='value' ]

// Write Css with traversing from Parent to child
// parenttagname >> childtagname

// If needs to write the locator based on text
// text=''


