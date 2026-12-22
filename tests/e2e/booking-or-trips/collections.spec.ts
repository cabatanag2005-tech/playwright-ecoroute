import { test, expect, useLoggedIn } from '../../fixtures';
import { NO_MATCH } from '../../../test-data/users';

test.describe('Dashboard and collection records', () => {
  useLoggedIn();

  test('TC-21 dashboard shows history, insight and map', { tag: '@high' }, async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await expect(dashboardPage.historyHeading()).toBeVisible();
    await expect(dashboardPage.insightHeading()).toBeVisible();
    await expect(dashboardPage.previousWeek()).toBeVisible();
    await expect(dashboardPage.expandMap()).toBeVisible();
  });

  test('TC-22 sidebar links open each main page', { tag: '@high' }, async ({ page, dashboardPage, sidebar }) => {
    await dashboardPage.goto();
    await sidebar.link('Waste Data').click();
    await expect(page).toHaveURL(/\/waste-data/);
    await sidebar.link('Route Planning').click();
    await expect(page).toHaveURL(/\/route-planning/);
    await sidebar.link('Settings').click();
    await expect(page).toHaveURL(/\/settings/);
  });

  test('TC-23 waste data shows import and export actions', { tag: '@high' }, async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await expect(wasteDataPage.heading()).toBeVisible();
    await expect(wasteDataPage.importButton()).toBeVisible();
    await expect(wasteDataPage.exportButton()).toBeVisible();
  });

  test('TC-24 waste type filter keeps the chosen type', { tag: '@medium' }, async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await wasteDataPage.wasteType().selectOption({ label: 'Mixed' });
    await expect(wasteDataPage.selectedWasteType()).toHaveText('Mixed');
  });

  test('TC-25 record search with no match shows the empty state', { tag: '@medium' }, async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await wasteDataPage.search().fill(NO_MATCH);
    await expect(wasteDataPage.noRecords()).toBeVisible();
  });

  test('TC-26 area scope button switches between all and active', { tag: '@low' }, async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    const before = await wasteDataPage.areaScope().innerText();
    await wasteDataPage.areaScope().click();
    await expect(wasteDataPage.areaScope()).not.toHaveText(before);
  });

  test('TC-27 session survives a page reload', { tag: '@high' }, async ({ page, dashboardPage }) => {
    await dashboardPage.goto();
    await expect(dashboardPage.heading()).toBeVisible();
    await page.reload();
    await expect(dashboardPage.heading()).toBeVisible();
  });
});
