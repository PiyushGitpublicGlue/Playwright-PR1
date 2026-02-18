import { test, expect } from '@playwright/test';

test.skip('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test.skip('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('p10 login',async ({page})=>{
  await page.goto("http://10.131.73.11:5000")
  await page.locator("#username").fill("root")
  await page.locator("#password").fill("panasonic123")
  await page.locator("#submit").click()
  await page.waitForTimeout(8000)
  //plan page
  await page.locator("#idPlanMenu").click()
  await page.locator("//div[@id='productListTable'] //div //span").first().click()
  let list = await page.locator("//div[@id='productListTable'] //div //span").allInnerTexts()
  console.log(list)
  //expect(validateLine).toEqual("Line")
  //Configure page
  await page.locator("#idConfigureMenu").click()
  //click on line
  await page.locator("#idConfigureProductionLine").click()
  //get Line information
  let lineInformation = await page.locator("#headerTitle").innerText()
  console.log(`line information : ${lineInformation}`)
  ////table //tr //td[@class='first-column']
  //factory manager
  await page.locator("#idFactoryManager").click()
  let checkLineFromFactory = await page.locator(`//table //tr //td[@class='first-column' and text()='${lineInformation}']`).innerText()
  expect(checkLineFromFactory).toEqual(lineInformation)
  await page.pause()
})
