import { test as setup, expect, credentials } from './index';
import { AUTH_FILE } from '../../utils/env';

setup('authenticate test account', async ({ page, loginPage, dashboardPage }) => {
  setup.skip(!credentials.present, 'TEST_USER_USERNAME / TEST_USER_PASSWORD not set');
  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password, { remember: true });
  await expect(page).not.toHaveURL(/\/login/, { timeout: 30_000 });
  await dashboardPage.goto();
  await expect(dashboardPage.heading()).toBeVisible();
  await page.context().storageState({ path: AUTH_FILE, indexedDB: true });
});
