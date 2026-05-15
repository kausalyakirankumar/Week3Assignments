import{test} from "@playwright/test";

test("Home Assignments on leaftap",async ({page}) => {

    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.locator('#username').fill("democsr2");
    await page.locator('#password').fill("crmsfa");
    await page.locator('.decorativeSubmit').click();
    await page.locator('//a[contains(text(),"CRM/SFA")]').click();
    await page.locator('//a[text()="Leads"]').click();
    await page.locator('//a[text()="Create Lead"]').click();
    await page.locator('#createLeadForm_companyName').fill("KSquare");
    await page.locator('#createLeadForm_firstName').fill("ABC");
    await page.locator('#createLeadForm_lastName').fill("A");
    await page.locator('#createLeadForm_personalTitle').fill("Mrs.");
    await page.locator('#createLeadForm_generalProfTitle').fill("Test");
    await page.locator('#createLeadForm_annualRevenue').fill("2000000");
    await page.locator('#createLeadForm_departmentName').fill("Computer");
    await page.locator('#createLeadForm_primaryPhoneNumber').fill("989898989898");
    await page.locator('.smallSubmit').click();
    console.log(await page.title());
    await page.waitForTimeout(5000); 
    


});