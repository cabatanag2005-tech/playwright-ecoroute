import { test, expect, useLoggedIn } from '../../fixtures';
import { INVALID_LOGIN } from '../../../test-data/users';
import { mockApi } from '../../../utils/mock';

const MOBILE = { width: 390, height: 844 };

test.describe('Login network failures', () => {
  for (const [id, label, reply] of [
    ['TC-33', 'a server error', { status: 500 }],
    ['TC-34', 'a dropped connection', { abort: true }],
  ] as const) {
    test(`${id} ${label} keeps the user on a usable login form`, { tag: '@high' }, async ({ page, loginPage }) => {
      const calls = await mockApi(page, '/api/Auth/login', reply);
      await loginPage.goto();
      await loginPage.login(INVALID_LOGIN.username, INVALID_LOGIN.password);
      await expect.poll(() => calls.count).toBeGreaterThan(0);
      await expect(loginPage.loginButton).toBeEnabled();
      await expect(page).toHaveURL(/\/login/);
    });
  }
});

test.describe('Signed-in network failures', () => {
  useLoggedIn();

  test('TC-35 waste API 500 keeps the page usable', { tag: '@medium' }, async ({ page, wasteDataPage, sidebar }) => {
    const calls = await mockApi(page, '/api/Waste', { status: 500 });
    await wasteDataPage.goto();
    await expect.poll(() => calls.count).toBeGreaterThan(0);
    await expect(wasteDataPage.heading()).toBeVisible();
    await expect(sidebar.link('Dashboard')).toBeVisible();
  });

  test('TC-36 route API 500 keeps the planner usable', { tag: '@high' }, async ({ page, routePage }) => {
    const calls = await mockApi(page, '/api/ml/routes', { status: 500 });
    await routePage.goto();
    await expect.poll(() => calls.count).toBeGreaterThan(0);
    await expect(routePage.heading()).toBeVisible();
    await expect(routePage.viewAreas()).toBeEnabled();
  });

  test('TC-37 vehicle API 500 still lets the truck dialog close', { tag: '@medium' }, async ({ page, routePage }) => {
    const calls = await mockApi(page, '/api/Vehicles', { status: 500 });
    await routePage.goto();
    await routePage.viewTrucks().click();
    await expect.poll(() => calls.count).toBeGreaterThan(0);
    await routePage.close('trucks').click();
    await expect(routePage.trucksDialog()).toBeHidden();
  });
});

test.describe('Mobile viewport', () => {
  test.use({ viewport: MOBILE });

  test('TC-38 login form fits a mobile screen', { tag: '@medium' }, async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeInViewport();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test.describe('signed in', () => {
    useLoggedIn();
    test('TC-39 route planning has no sideways scrolling on mobile', { tag: '@medium' }, async ({ page, routePage }) => {
      await routePage.goto();
      await expect(routePage.heading()).toBeVisible();
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(MOBILE.width);
    });
  });
});

test.describe('Desktop viewport', () => {
  useLoggedIn();
  test.use({ viewport: { width: 1440, height: 900 } });

  test('TC-40 sidebar and logout are visible on desktop', { tag: '@low' }, async ({ dashboardPage, sidebar }) => {
    await dashboardPage.goto();
    await expect(sidebar.link('Route Planning')).toBeVisible();
    await expect(sidebar.logout).toBeVisible();
  });
});
