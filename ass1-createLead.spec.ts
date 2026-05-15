import{test,expect} from "@playwright/test";

test("Create Lead in salesforce",async ({page,context}) => {

     // Grant location permission
    await context.grantPermissions(['geolocation']);

    // Set fake location
    await context.setGeolocation({
        latitude: 13.0827,
        longitude: 80.2707
    });

    await page.goto("https://login.salesforce.com")
    await page.getByRole("textbox",{name:"Username"}).fill("dilipkumar.rajendran@testleaf.com");
    await page.getByRole("textbox",{name:"Password"}).fill("TestLeaf@2025");
    await page.getByRole("button",{name:"Log In"}).click();
    await page.locator('//div[@aria-label="App"]').click();
    await page.locator("//p[text()='Sales']").click();
    await page.locator("//a/span[text()='Leads']").click();
    await page.locator('//div[@title="New"]').click();
    await page.locator('//button[@name="salutation"]').click();
    await page.locator('//span[text()="Mrs."]').click();
    await page.locator('//input[@name="lastName"]').fill("TestK");
    await page.locator('//input[@name="Company"]').fill("ABC");
    await page.locator('//button[@name="SaveEdit"]').click();
    await expect(page.getByText('was created')).toBeVisible();

   



    await page.waitForTimeout(8000); 
    
})