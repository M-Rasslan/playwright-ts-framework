import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com');
  await page.getByText('Forms').click();
  await page.getByText('Form Layouts').click();
});


test('Locator Syntax Rules', async ({ page }) => {
  //Find by Tag
  page.locator('input');

  //Find by ID
  page.locator('#inputEmail1');

  //Find by Class Value
  page.locator('.shape-rectangle');

  //Find by any Attribute
  page.locator('[placeholder="Email"]');

  //Find by full Class Value
  page.locator('[class="input-full-width size-medium shape-rectangle nb-transition"]');

  //Find by several Attributes
  page.locator('input[placeholder="Email"][nbinput"]');

  //Fin by XPath (NOT RECOMMENDED)
  page.locator('//input[@id="inputEmail1"]');

  //Find by Text 
  page.locator(':text("Using")'); //Find by Text (Partial Text Match)
  page.locator(':text-is("Using the Grid")'); //Find by Text (Exact Text Match in HTML Element)
});

test('User Visible Locatots', async ({ page }) => {
  //Find by Role
  await page.getByRole('button', { name: 'Sign in' }).first().click();
  await page.getByRole('textbox', { name: 'Email' }).first().fill('test@test.com');

  //Find by Label
  await page.getByLabel('Email').first().fill('test2@test.com');

  //Find by Placeholder
  await page.getByPlaceholder('Jane Doe').first().fill('Rasslan');

  //Find by Text
  await page.getByText('Submit').first().click();

  //Find by Test ID
  //Commented out because the testIdAttribute was set to a custom one in the playwright.config.ts file
  // await page.getByTestId('inputEmail1').fill('test3@test.com');

  //Find by Title
  await page.getByTitle('IoT Dashboard').click();
});

test('Locating Child Elements | Chained Locators', async ({ page }) => {
  await page.locator('nb-card', { hasText: 'Using the Grid' })
    .locator('nb-radio').filter({ hasText: 'Option 1' }).click();
});