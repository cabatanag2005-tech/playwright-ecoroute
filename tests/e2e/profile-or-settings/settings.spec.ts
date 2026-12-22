import { test, expect, useLoggedIn, credentials } from '../../fixtures';

test.describe('Account settings', () => {
  useLoggedIn();

  test('TC-28 account page shows the signed-in user details', { tag: '@high' }, async ({ settingsPage }) => {
    await settingsPage.goto('account');
    await expect(settingsPage.heading('Account Information')).toBeVisible();
    await expect(settingsPage.text(credentials.username)).toBeVisible();
  });

  test('TC-29 edit profile reveals an editable field', { tag: '@medium' }, async ({ settingsPage }) => {
    await settingsPage.goto('account');
    await settingsPage.editProfile().click();
    await expect(settingsPage.firstTextbox()).toBeEditable();
  });

  test('TC-30 current password is masked until revealed', { tag: '@medium' }, async ({ settingsPage }) => {
    await settingsPage.goto('security');
    await settingsPage.currentPassword().fill('secret');
    await expect(settingsPage.currentPassword()).toHaveAttribute('type', 'password');
    await settingsPage.showPassword().click();
    await expect(settingsPage.currentPassword()).toHaveAttribute('type', 'text');
  });

  test('TC-31 mismatched new passwords are rejected', { tag: '@high' }, async ({ settingsPage }) => {
    await settingsPage.goto('security');
    await settingsPage.currentPassword().fill('Not-The-Password-1!');
    await settingsPage.newPassword().fill('Abcdef123!');
    await settingsPage.confirmPassword().fill('Different999!');
    await settingsPage.updatePassword().click();
    await expect(settingsPage.mismatchMessage()).toBeVisible();
  });

  test('TC-32 data preferences shows overview and safe defaults', { tag: '@medium' }, async ({ settingsPage }) => {
    await settingsPage.goto('data-preferences');
    await expect(settingsPage.region('Your data overview')).toBeVisible();
    await expect(settingsPage.region('Export your data')).toBeVisible();
    await expect(settingsPage.exportAll()).toBeEnabled();
    await expect(settingsPage.deleteSelected()).toBeDisabled();
  });
});
