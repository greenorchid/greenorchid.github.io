import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const root = 'https://behan.dev';
const { articles, recipes } = JSON.parse(readFileSync('build/content.json', 'utf8'));
const write = (file, body) => writeFileSync('build/' + file, body + '\n');
const guide = [
	'# Marc Behan',
	'> Global engineering leadership, platform engineering and developer experience.',
	'',
	'## Start here',
	'',
	'- [Leadership](https://behan.dev/)',
	'- [Experience](https://behan.dev/about)',
	'- [Writing and recipe index](https://behan.dev/content.json): Each entry has a canonical URL and a Markdown URL.',
	'- [Writing feed](https://behan.dev/feed.json)'
];
for (const [kind, items] of [
	['blog', articles],
	['recipes', recipes]
]) {
	const dir = 'src/lib/' + kind + '/posts';
	assert.deepEqual(
		items.map((p) => p.slug + '.md').sort(),
		readdirSync(dir)
			.filter((f) => f.endsWith('.md'))
			.sort(),
		'Index differs from ' + dir
	);
	guide.push('', kind === 'blog' ? '## Writing' : '## Recipes', '');
	for (const p of items) {
		assert.match(p.slug, /^[a-zA-Z0-9_-]+$/);
		const target = 'markdown/' + kind + '/' + p.slug + '.md';
		assert.equal(p.markdown, root + '/' + target);
		assert.equal(p.url, root + '/' + kind + '/' + p.slug);
		assert.ok(
			p.title && !p.title.startsWith('Error:') && Number.isFinite(Date.parse(p.date)),
			p.slug
		);
		const raw = readFileSync(dir + '/' + p.slug + '.md', 'utf8');
		assert.equal(readFileSync('build/' + target, 'utf8'), raw);
		guide.push('- [' + p.title.replace(/[\r\n]/g, ' ') + '](' + p.markdown + ')');
	}
}
write('llms.txt', guide.join('\n'));
const feed = JSON.parse(readFileSync('build/feed.json', 'utf8'));
assert.equal(feed.items.length, articles.length);
assert.ok(readFileSync('build/rss.xml', 'utf8').includes('<rss '));
assert.ok(readFileSync('build/sitemap.xml', 'utf8').includes('<urlset '));
