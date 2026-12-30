import { test, expect } from '@playwright/test';

test('homepage presents engineering leadership', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1, name: /Marc Behan/ })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'How I lead' })).toBeVisible();
});

test('primary navigation exposes direct links at every viewport', async ({ page }) => {
	await page.goto('/');
	const nav = page.getByRole('banner').getByRole('navigation', { name: 'Primary' });
	await expect(nav).toBeVisible();

	for (const [name, path] of Object.entries({
		Writing: '/blog',
		Recipes: '/recipes',
		Links: '/links',
		About: '/about'
	})) {
		const link = nav.getByRole('link', { name, exact: true });
		await expect(link).toBeVisible();
		await expect(link).toHaveAttribute('href', path);
		await expect(link).toBeInViewport();
	}
});
