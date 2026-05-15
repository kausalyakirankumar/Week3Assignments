import{test,expect} from "@playwright/test";
 test("Edit Individuals",async ({page,context}) => {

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
    await page.locator('//button[@aria-label="View All Applications"]').click();
    await page.locator('//input[@placeholder="Search apps or items..."]').fill("Individuals");
    await page.locator('//a[@data-label="Individuals"]').click();
    await page.locator('//input[@placeholder="Search this list..."]').fill("Kiran");
    await page.locator('//input[@placeholder="Search this list..."]').press("Enter");
    //await page.getByText("Kiran").first().hover();
    await page.getByRole('button', { name: 'Show Actions' })
.first()
.click();

await page.getByRole('menuitem', { name: 'Edit' })
.click();
await page.getByRole('button', { name: 'Salutation' })
.click();
await page.locator('//a[@title="Mrs."]').click();
await page.locator('//input[@placeholder="First Name"]').fill("Kausalya");
await page.locator('//span[text()="Save"]').click();
await expect(page.getByText(/saved/i)).toBeVisible();

   
   
   
     await page.waitForTimeout(3000); 




})