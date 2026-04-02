import { expect, Page } from '@playwright/test';

/**
 * Reusable sign-in helper shared by all generated V2 tests.
 */
export async function login(page: Page): Promise<void> {
  await page.goto('/');

  await page.getByLabel(/username/i).fill('admin');
  await page.getByLabel(/password/i).fill('password123');
  await page.getByRole('button', { name: /sign in/i }).click();

  // Wait until the application shell is visible before project navigation begins.
  await expect(page.getByRole('main')).toBeVisible();
}
