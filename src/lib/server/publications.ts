import { getAllPosts } from '$lib/blog/utils';
import { getAllRecipes } from '$lib/recipes/utils';
import { writing, summary } from '$lib/fieldnotes';

export function catalogue() {
	return {
		version: 1,
		author: 'Marc Behan',
		articles: getAllPosts().map((p) => ({
			...writing(p),
			markdown: 'https://behan.dev/markdown/blog/' + p.slug + '.md',
			url: 'https://behan.dev/blog/' + p.slug
		})),
		recipes: getAllRecipes().map((p) => ({
			...summary(p),
			markdown: 'https://behan.dev/markdown/recipes/' + p.slug + '.md',
			url: 'https://behan.dev/recipes/' + p.slug
		}))
	};
}
const root = 'https://behan.dev';
const xml = (value: string) =>
	String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const title = 'Fieldnotes by Marc Behan';
export function sitemap() {
	const { articles, recipes } = catalogue();
	const links = ['/', '/about', '/links', '/blog', '/recipes']
		.map((path) => root + path)
		.concat([...articles, ...recipes].map((p) => p.url));
	return (
		'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
		links.map((url) => '<url><loc>' + xml(url) + '</loc></url>').join('\n') +
		'\n</urlset>'
	);
}
export function jsonFeed() {
	const { articles } = catalogue();
	return JSON.stringify(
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
	);
}
export function rss() {
	const { articles } = catalogue();
	return (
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
}
