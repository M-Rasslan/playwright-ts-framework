import { test, expect } from '@playwright/test';
import { constants } from '../../src/data/constants';

test.beforeEach(async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
});

test('Test 1 | Signup Page', async ({ page }) => {
  await page.getByTestId('signup-email').fill(`user${Date.now()}@test.com`);
  await page.getByTestId('signup-name').click();
  await page.getByTestId('signup-name').fill('Test User 1');
  await page.getByTestId('signup-button').click();
  await expect(page.getByText('Enter Account Information')).toBeVisible();
});

test('Test 2 | Valid Login', async ({ page }) => {
  await page.getByTestId('login-email').click();
  await page.getByTestId('login-email').fill(constants.Email);
  await page.getByTestId('login-password').click();
  await page.getByTestId('login-password').fill(constants.Password);
  await page.getByTestId('login-button').click();
  await expect(page.getByText('Logged in as Test')).toHaveText('Logged in as Test 1');
});

test('Test 3 | Invalid Login', async ({ page }) => {
  await page.getByTestId('login-email').click();
  await page.getByTestId('login-email').fill(constants.Email);
  await page.getByTestId('login-password').click();
  await page.getByTestId('login-password').fill('1234567');
  await page.getByTestId('login-button').click();
  await expect(page.getByText('Your email or password is incorrect!', { exact: true })).toBeVisible();
});