import { expect, Page } from '@playwright/test';

/**
 * Reusable login helper for the demo board app.
 * Kept intentionally simple so test setup stays easy to read.
 */
export async function login(page: Page): Promise<void> {
  await page.goto('/');

  await page.getByLabel(/username/i).fill('admin');
  await page.getByLabel(/password/i).fill('password123');
  await page.getByRole('button', { name: /sign in/i }).click();

  // Wait for the main board shell so downstream checks are stable.
  await expect(page.getByRole('banner').getByRole('heading', { name: /web application/i })).toBeVisible();
}
