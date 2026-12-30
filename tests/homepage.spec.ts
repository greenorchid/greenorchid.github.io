import { test, expect } from '@playwright/test';

test('homepage offers a direct route to LinkedIn', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('link', { name: /Connect on LinkedIn/ })).toHaveAttribute(
		'href',
		'https://www.linkedin.com/in/mpbehan'
	);
});

test('selected perspectives lead to the full writing archive', async ({ page }) => {
	await page.goto('/');
	const main = page.getByRole('main');
	await expect(main.getByRole('heading', { name: 'Selected Perspectives' })).toBeVisible();
	await expect(main.locator('a[href^="/blog/"]').first()).toBeVisible();
	await main.getByRole('link', { name: /Browse all \d+ articles/ }).click();
	await expect(page).toHaveURL(/\/blog\/?$/);
	await expect(page.getByRole('heading', { name: 'Fieldnotes' })).toBeVisible();
});
