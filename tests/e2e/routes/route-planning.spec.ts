import { test, expect, useLoggedIn } from '../../fixtures';
import { NO_MATCH } from '../../../test-data/users';

test.describe('Route planning', () => {
  useLoggedIn();
  test.beforeEach(async ({ routePage }) => {
    await routePage.goto();
    await expect(routePage.heading()).toBeVisible();
  });

  test('TC-13 planner shows date, areas, trucks and summary cards', { tag: '@high' }, async ({ routePage }) => {
    await expect(routePage.calendar()).toBeVisible();
    await expect(routePage.viewAreas()).toBeVisible();
    await expect(routePage.viewTrucks()).toBeVisible();
    for (const label of ['ACTIVE ROUTES', 'VEHICLES DEPLOYED', 'TOTAL DISTANCE', 'COLLECTION WINDOW']) {
      await expect(routePage.summaryLabel(label)).toBeVisible();
    }
  });

  test('TC-14 route table shows distance, status and ETA columns', { tag: '@high' }, async ({ routePage }) => {
    for (const name of ['Route ID', 'Collection Areas', 'Vehicle', 'Stops', 'Distance', 'Status', 'ETA']) {
      await expect(routePage.column(name)).toBeVisible();
    }
  });

  test('TC-15 route search with no match shows the empty state', { tag: '@medium' }, async ({ routePage }) => {
    await routePage.routeSearch().fill(NO_MATCH);
    await expect(routePage.noRoutes()).toBeVisible();
  });

  test('TC-16 collection areas dialog opens and closes', { tag: '@high' }, async ({ routePage }) => {
    await routePage.viewAreas().click();
    await expect(routePage.areasDialog()).toBeVisible();
    await routePage.close('areas').click();
    await expect(routePage.areasDialog()).toBeHidden();
  });

  test('TC-17 area search filters the list', { tag: '@medium' }, async ({ routePage }) => {
    await routePage.viewAreas().click();
    await routePage.areaSearch().fill('Rosewood');
    await expect(routePage.area('Rosewood Residence')).toBeVisible();
    await expect(routePage.area('Silver Hills Subdivision')).toBeHidden();
  });

  test('TC-18 truck management dialog offers adding a truck', { tag: '@high' }, async ({ routePage }) => {
    await routePage.viewTrucks().click();
    await expect(routePage.addTruck()).toBeVisible();
    await routePage.close('trucks').click();
    await expect(routePage.trucksDialog()).toBeHidden();
  });

  test('TC-19 an operation control reflects the current state', { tag: '@high' }, async ({ routePage }) => {
    await expect(routePage.operationButton()).toBeVisible();
  });

  test('TC-20 total distance persists after reload', { tag: '@medium' }, async ({ page, routePage }) => {
    await expect(routePage.totalDistance()).toBeVisible();
    await expect(routePage.operationButton()).toBeVisible();
    const before = await routePage.totalDistance().innerText();
    await page.reload();
    await expect(routePage.totalDistance()).toHaveText(before);
  });
});
