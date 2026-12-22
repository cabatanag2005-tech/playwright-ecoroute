import { test, expect, credentials } from '../../fixtures';
import { INVALID_LOGIN, PROTECTED_PAGES } from '../../../test-data/users';

test.describe('Authentication and session', () => {
  test('TC-01 valid login leaves the login page', { tag: '@high' }, async ({ page, loginPage }) => {
    test.skip(!credentials.present, 'needs test account');
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).not.toHaveURL(/\/login/);
  });

  test('TC-02 wrong credentials show an error and stay on login', { tag: '@high' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(INVALID_LOGIN.username, INVALID_LOGIN.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-03 empty submit does not sign in', { tag: '@medium' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();
    await expect(loginPage.heading).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-04 password is masked until revealed', { tag: '@medium' }, async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.passwordInput.fill('secret');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await loginPage.togglePassword.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
  });

  test('TC-05 remember me can be toggled', { tag: '@low' }, async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.rememberMeLabel.click();
    await expect(loginPage.rememberMe).toBeChecked();
    await loginPage.rememberMeLabel.click();
    await expect(loginPage.rememberMe).not.toBeChecked();
  });

  test('TC-06 sign up link opens the signup page', { tag: '@low' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.signupLink.click();
    await expect(page).toHaveURL(/\/signup/);
  });

  test('TC-07 forgot password link opens the reset page', { tag: '@medium' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });

  // Signs in itself, so logging out does not revoke the shared saved session.
  test('TC-08 logout clears the session', { tag: '@high' }, async ({ page, loginPage, sidebar, dashboardPage }) => {
    test.skip(!credentials.present, 'needs test account');
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).not.toHaveURL(/\/login/);
    await dashboardPage.goto();
    await sidebar.logout.click();
    await expect(page).toHaveURL(/\/login/);
    await dashboardPage.goto();
    await expect(page).toHaveURL(/\/login/);
  });

  for (const { id, name, path } of PROTECTED_PAGES) {
    test(`${id} signed-out visit to ${name} redirects to login`, { tag: '@high' }, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login/);
    });
  }
});
