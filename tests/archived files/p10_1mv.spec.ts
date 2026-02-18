import { test, expect } from '@playwright/test';

test('Dynamic Row Selection and Form Filling', async ({ page }) => {
  let source_ip = '10.131.73.72';

  // Helper function to fill a textbox, press Enter, and wait
  async function fillAndEnter(value: string) {
    await page.getByRole('textbox').fill(value);
    await page.getByRole('textbox').press('Enter');
    await page.waitForTimeout(500); // Reduced timeout for efficiency
  }

  // 1. Login Logic
  await page.goto(`http://${source_ip}:18089/cas/login?locale=en&service=http://${source_ip}:5000/`);
  await page.getByRole('textbox', { name: 'UserID:' }).fill('root');
  await page.getByRole('textbox', { name: 'Password:' }).fill('panasonic123');
  await page.getByRole('button', { name: 'LOGIN' }).click();

  // 2. Navigate to view
  await page.getByRole('combobox').selectOption('M1-Front');

  // 3. Define the generic row locator
  const rowLocator = page.locator('div[role="rowgroup"] > div');
  await rowLocator.first().waitFor();

  const rowCount = await rowLocator.count();
  console.log(`Detected ${rowCount} items. Starting automation...`);

  // 4. Loop through each row
  for (let i = 0; i < rowCount; i++) {
    i=0
    const currentRow = rowLocator.nth(i);

    // Extract Part Number from the current row
    const partNumber = (await currentRow.locator('span').last().innerText()).trim();
    const location = (await currentRow.locator('p').innerText()).trim();
    
    console.log(`Processing Location: ${location} | Part: ${partNumber}`);

    // Click the row to select it
    await currentRow.click();
    await page.waitForTimeout(500);

    // 5. Fill information as requested
    // Reel ID: MT + partnumber + PS1001
    await fillAndEnter(`MT${partNumber}PS1001`);
    
    // Part Number
    await fillAndEnter(partNumber);
    
    // Lot Number
    await fillAndEnter('LOT01');
    
    // Vendor Name
    await fillAndEnter('VEN01');
    
    // Quantity
    await fillAndEnter('1001');

    console.log(`Finished sequence for ${partNumber}`);
    
    // Optional: add a pause if you need to inspect between items
    await page.pause(); 
  }
});