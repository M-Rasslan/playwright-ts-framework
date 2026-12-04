import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.route(/(googlesyndication|doubleclick|googleadservices|adservice\.google)/, route => route.abort());
    await page.goto('https://automationexercise.com');
});

test.describe('Test 1', () => {
    test('Verify that the logo is displayed on the home page', async ({ page }) => {
        const logo = page.getByRole('link', { name: 'Website for automation' });
        await expect(logo).toBeVisible();
    });
});

test.describe('Test 2', () => {
    test('Verify that that the results show "Blue Top"', async ({ page }) => {
        const products = page.getByRole('link', { name: ' Products' });
        await expect(products).toBeVisible();
        products.click();
        const searchBox =  page.getByRole('textbox', { name: 'Search Product' });
        await searchBox.click();
        await searchBox.fill('Blue Top');
        const submitSearch = page.locator('#submit_search');
        await submitSearch.click();
        await expect(page.locator('div').filter({ hasText: 'Rs. 500 Blue Top Add to cart' }).nth(4)).toContainText('Blue Top');
    });
});