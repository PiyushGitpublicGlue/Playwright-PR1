import { test, expect } from '@playwright/test';

test('Dynamic Red Item Verification', async ({ page }) => {
  let source_ip = '10.131.73.72';

  // Helper to fill and submit
  async function fillAndEnter(value: string) {
    const input = page.getByRole('textbox');
    await input.fill(value);
    await input.press('Enter');
    await page.waitForTimeout(400); 
  }

  // 1. Login and Setup
  await page.goto(`http://${source_ip}:18089/cas/login?locale=en&service=http://${source_ip}:5000/`);
  await page.getByRole('textbox', { name: 'UserID:' }).fill('root');
  await page.getByRole('textbox', { name: 'Password:' }).fill('panasonic123');
  await page.getByRole('button', { name: 'LOGIN' }).click();
  await page.getByRole('combobox').selectOption('M1-Front');

  // 2. Continuous Processing Loop
  while (true) {
    // Always look at the first row in the grid
    const firstRow = page.locator('div[role="rowgroup"] > div').nth(0);
    
    // Check if the item is still red
    // The red circle has stroke="red" in the SVG
    const isRed = await firstRow.locator('svg circle[stroke="red"]').isVisible();

    if (!isRed) {
      console.log("No more red items found at the top. Verification complete.");
      break;
    }

    // 3. Extract Data from the red item
    const location = (await firstRow.locator('p').innerText()).trim();
    const partNumber = (await firstRow.locator('span').last().innerText()).trim();

    console.log(`Verifying Red Item - Location: ${location}, Part: ${partNumber}`);

    // 4. Perform Actions
    await firstRow.click();
    
    // Reel ID: MT + partnumber + PS1001
    await fillAndEnter(`MT${partNumber}PS1001`);
    await fillAndEnter(partNumber);
    await fillAndEnter('LOT01');
    await fillAndEnter('VEN01');
    await fillAndEnter('1001');

    // 5. Wait for UI to re-order (Item moves to bottom, new item moves to top)
    await page.waitForTimeout(1500); 
  }
});