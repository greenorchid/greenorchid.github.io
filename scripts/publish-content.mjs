import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const root = 'https://behan.dev';
const { articles, recipes } = JSON.parse(readFileSync('build/content.json', 'utf8'));
const write = (file, body) => writeFileSync('build/' + file, body + '\n');
const xml = (value) =>
	String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const links = ['/', '/about', '/links', '/blog', '/recipes'].map((path) => root + path);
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
	mkdirSync('build/markdown/' + kind, { recursive: true });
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
		write(target, raw.trimEnd());
		links.push(p.url);
		guide.push('- [' + p.title.replace(/[\r\n]/g, ' ') + '](' + p.markdown + ')');
	}
}
write('llms.txt', guide.join('\n'));
write(
	'sitemap.xml',
	'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
		links.map((url) => '<url><loc>' + xml(url) + '</loc></url>').join('\n') +
		'\n</urlset>'
);
const title = 'Fieldnotes by Marc Behan';
write(
	'feed.json',
	JSON.stringify(
		{
			version: 'https://jsonfeed.org/version/1.1',
			title,
			home_page_url: root + '/blog',
			feed_url: root + '/feed.json',
			items: articles.map((p) => ({
				id: p.url,
				url: p.url,
				title: p.title,
				content_text: p.excerpt || p.title,
				date_published: new Date(p.date).toISOString(),
				tags: p.tags
			}))
		},
		null,
		2
	)
);
write(
	'rss.xml',
	'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>' +
		title +
		'</title><link>' +
		root +
		'/blog</link><description>Engineering leadership and platforms</description>\n' +
		articles
			.map(
				(p) =>
					'<item><title>' +
					xml(p.title) +
					'</title><link>' +
					xml(p.url) +
					'</link><guid>' +
					xml(p.url) +
					'</guid><pubDate>' +
					new Date(p.date).toUTCString() +
					'</pubDate><description>' +
					xml(p.excerpt) +
					'</description></item>'
			)
			.join('\n') +
		'\n</channel></rss>'
);
