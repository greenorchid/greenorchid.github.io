import { expect, test } from '@playwright/test';

test('ALARA experiment record stays italic and identifies private evidence without dead links', async ({
	page
}) => {
	await page.goto('/blog/alara-bounded-delegation');
	const record = page.locator('article p').filter({ hasText: 'Experiment record:' });
	const emphasis = record.locator('em');

	await expect(emphasis).toHaveCSS('font-style', 'italic');
	await expect(emphasis).toHaveText(/^Experiment record:.*a new run\.$/s);
	await expect(emphasis).toContainText('private project repository (not publicly accessible)');
	await expect(emphasis.locator('a')).toHaveCount(0);

	const commits = [
		'822135fc604c66cd7f53176fe54ea8953d088c9a',
		'03e7d86530224a88948eff98e686fd72065ecbac',
		'aa9c0a4ebb4e66e54e5075ebcaa08a750e66f9e4',
		'0c1537e4a9a545ac4cef3a1174bce55726cd18bc',
		'b22404b5279a6675c1ed5e690b8b4fd4600922a9'
	];
	await expect(emphasis.locator('span[title]')).toHaveCount(commits.length);
	for (const sha of commits) {
		await expect(emphasis.locator(`span[title="${sha}"]`)).toHaveText(sha.slice(0, 7));
	}
});
