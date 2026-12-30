import { test, expect } from '@playwright/test';

test.describe('Bluesky Integration', () => {
	test('should show Sign in with Bluesky button on blog post', async ({ page }) => {
		await page.goto('/blog/ai-model-ingestion');
		await expect(page.getByRole('button', { name: 'Sign in with Bluesky' })).toBeVisible();
	});

	test('should show Sign in with Bluesky button on recipe', async ({ page }) => {
		await page.goto('/recipes/naan');
		await expect(page.getByRole('button', { name: 'Sign in with Bluesky' })).toBeVisible();
	});
});
