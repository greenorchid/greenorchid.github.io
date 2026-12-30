import { expect, test } from '@playwright/test';

test('ALARA experiment record stays italic with all six external links', async ({ page }) => {
	await page.goto('/blog/alara-bounded-delegation');
	const record = page.locator('article p').filter({ hasText: 'Experiment record:' });
	const emphasis = record.locator('em');

	await expect(emphasis).toHaveCSS('font-style', 'italic');
	await expect(emphasis).toHaveText(/^Experiment record:.*a new run\.$/s);
	await expect(emphasis.locator('a[target="_blank"]')).toHaveCount(6);
});
