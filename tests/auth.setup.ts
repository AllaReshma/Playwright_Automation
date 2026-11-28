import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import fs from 'fs';
import path from 'path';

const authFile = path.join('playwright', '.auth', 'standardUser.json');

setup('authenticate as standard user', async ({ page }) => {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD;

  if (!username) {
    throw new Error('Environment variable SAUCEDEMO_USERNAME is missing or empty.');
  }
  if (!password) {
    throw new Error('Environment variable SAUCEDEMO_PASSWORD is missing or empty.');
  }

  // Ensure directory exists
  const authDir = path.dirname(authFile);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  await expect(page).toHaveURL(/.*inventory.html/);
  await page.context().storageState({ path: authFile });
});
