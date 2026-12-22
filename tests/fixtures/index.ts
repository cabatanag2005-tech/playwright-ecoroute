import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { Sidebar } from '../../pages/sidebar.component';
import { DashboardPage } from '../../pages/dashboard.page';
import { WasteDataPage } from '../../pages/waste-data.page';
import { RoutePlanningPage } from '../../pages/route-planning.page';
import { SettingsPage } from '../../pages/settings.page';
import { AUTH_FILE, credentials } from '../../utils/env';
import { blockWrites } from '../../utils/mock';

type Fixtures = {
  safety: void;
  loginPage: LoginPage;
  sidebar: Sidebar;
  dashboardPage: DashboardPage;
  wasteDataPage: WasteDataPage;
  routePage: RoutePlanningPage;
  settingsPage: SettingsPage;
};

export const test = base.extend<Fixtures>({
  // Runs for every test without being asked for.
  safety: [async ({ page }, use) => { await blockWrites(page); await use(); }, { auto: true }],
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  sidebar: async ({ page }, use) => use(new Sidebar(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  wasteDataPage: async ({ page }, use) => use(new WasteDataPage(page)),
  routePage: async ({ page }, use) => use(new RoutePlanningPage(page)),
  settingsPage: async ({ page }, use) => use(new SettingsPage(page)),
});

/** Call at the top of a describe block whose tests need a signed-in user. */
export function useLoggedIn() {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD in .env.test');
  test.use({ storageState: credentials.present ? AUTH_FILE : undefined });
}

export { expect, credentials };
