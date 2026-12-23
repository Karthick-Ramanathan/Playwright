const {test, expect} = require('@playwright/test');

test.only('Browser Context Plawright test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator('input#username');
    const password = page.locator('input#password');
    const signin = page.locator("[name='signin']");
    console.log(await page.title());
    await userName.fill("rahulshetty");
    await password.fill("Learning@830$3mK2");
    await signin.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signin.click();
    //console.log(await page.locator('div.card-body a').textContent());
    // if multiple elememts returning we can use below format
    console.log(await page.locator('div.card-body a').first().textContent());
    console.log(await page.locator('div.card-body a').nth(5).textContent());
    console.log(await page.locator('div.card-body a').last().textContent());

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


