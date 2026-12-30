import { test, expect } from '@playwright/test';

test('homepage loads and shows URL input', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Watch YouTube without the noise/i })).toBeVisible();
  await expect(page.getByLabel(/YouTube video URL/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Watch/i })).toBeVisible();
});

test('rejects invalid URL', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel(/YouTube video URL/i).fill('https://example.com/video');
  await page.getByRole('button', { name: /Watch/i }).click();
  await expect(page.getByRole('alert')).toBeVisible();
});
