import { test, expect, devices } from '@playwright/test';
import { time } from 'console';
 

test('test', async ({ page }) => {
 
  let source_ip = '10.131.73.72';
 
    // Helper function to fill a textbox, press Enter, and wait
  async function fillAndEnter(value: string) {
      await page.waitForTimeout(1000);
      await page.getByRole('textbox').fill(value);
      await page.waitForTimeout(1000);
      await page.getByRole('textbox').press('Enter');
      //await page.waitForTimeout(1000);
  }
 
  async function performMV_Front(partnumber : string) {
    const randomAlphanumeric = Math.random().toString(36).substring(2, 6);
 
 
    await page.getByRole('textbox').click();
    await page.waitForTimeout(500);
    await fillAndEnter('REELVI101' + randomAlphanumeric);
    await fillAndEnter(partnumber);
    await fillAndEnter('LOT111');
    await fillAndEnter('VIKLINE1');
    await fillAndEnter('1002');
    await page.pause();  
  }
 
    async function performMV_Rear(partnumber : string) {
    const randomAlphanumeric = Math.random().toString(36).substring(2, 6);
    await page.waitForTimeout(500);
    await page.getByRole('combobox').selectOption('M1-Rear');
    await page.getByRole('textbox').click();
    await page.waitForTimeout(500);
    await fillAndEnter('REELVI101' + randomAlphanumeric);
    await fillAndEnter(partnumber);
    await fillAndEnter('LOT111');
    await fillAndEnter('VIKLINE1');
    await fillAndEnter('1000');
    await page.pause();  
  }
 
 
  await page.goto(`http://${source_ip}:18089/cas/login?locale=en&service=http://${source_ip}:5000/`);
  await page.waitForTimeout(500);
  await page.getByRole('textbox', { name: 'UserID:' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('textbox', { name: 'UserID:' }).fill('root');
  await page.waitForTimeout(500);
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('textbox', { name: 'Password:' }).fill('panasonic123');
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'LOGIN' }).click();
//   await page.waitForTimeout(500);
//   await performMV_Front('1005C');
//   await page.pause();
//   await performMV_Front('1005C');
//   await page.pause();
//   await performMV_Rear('0603C');
//   await page.pause();
//   await performMV_Rear('1005R');
    // 1. Define the generic locator for all rows
    await page.getByRole('combobox').selectOption('M1-Rear');
    const rowLocator = page.locator('div[role="rowgroup"] > div');

    // Wait for the list to have at least one item
    await rowLocator.first().waitFor();

    // 2. Count how many items are currently visible
    const rowCount = await rowLocator.count();
    console.log(`Detected ${rowCount} items in the list.`);

    const extractedData = [];

    // 3. Loop through each row to get 5L and 1005C
    for (let i = 0; i < rowCount; i++) {
        const currentRow = rowLocator.nth(i);

        // We use relative locators within the row
        // Location is typically the paragraph tag, Part is the span tag
        const location = await currentRow.locator('p').innerText();
        const partNumber = await currentRow.locator('span').last().innerText();

        extractedData.push({
            index: i,
            location: location.trim(),
            part: partNumber.trim()
        });
    }

    console.table(extractedData);
  await page.pause();
});