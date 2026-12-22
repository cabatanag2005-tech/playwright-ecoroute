import type { Page } from '@playwright/test';

export class RoutePlanningPage {
  constructor(readonly page: Page) {}
  heading = () => this.page.getByRole('heading', { name: 'Route Planning', level: 1 });
  calendar = () => this.page.getByRole('button', { name: /^Calendar/ });
  viewAreas = () => this.page.getByRole('button', { name: /View Areas/ });
  viewTrucks = () => this.page.getByRole('button', { name: /View Trucks/ });
  // The label depends on today's operation state.
  operationButton = () => this.page.getByRole('button', { name: /^(Start Operation|Cancel Operation|Operation Completed)$/ });
  summaryLabel = (name: string) => this.page.getByText(name, { exact: true });
  totalDistance = () => this.page.getByRole('strong').filter({ hasText: /\d+(\.\d+)?\s*km/ }).first();
  column = (name: string) => this.page.getByRole('columnheader', { name, exact: true });
  routeSearch = () => this.page.getByRole('textbox', { name: 'Search route or area...' });
  noRoutes = () => this.page.getByRole('cell', { name: 'No routes found.' });
  areasDialog = () => this.page.getByRole('dialog', { name: 'Choose Talamban Collection Areas' });
  areaSearch = () => this.areasDialog().getByRole('textbox', { name: 'Search collection areas' });
  area = (name: string) => this.areasDialog().getByRole('button', { name: new RegExp(name) });
  trucksDialog = () => this.page.getByRole('dialog', { name: 'Truck Management' });
  addTruck = () => this.trucksDialog().getByRole('button', { name: '+ Add Truck' });
  close = (dialog: 'areas' | 'trucks') =>
    (dialog === 'areas' ? this.areasDialog() : this.trucksDialog()).getByRole('button', { name: 'Close' }).first();
  async goto() {
    await this.page.goto('/route-planning');
  }
}
