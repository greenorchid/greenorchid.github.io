import { json } from '@sveltejs/kit';
import { getAllPosts } from '$lib/blog/utils';
import { getAllRecipes } from '$lib/recipes/utils';
import { writing, summary } from '$lib/fieldnotes';
export const prerender = true;
export function GET() {
	return json({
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
	});
}
