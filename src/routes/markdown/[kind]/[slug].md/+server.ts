import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const prerender = true;
const sources = import.meta.glob<string>('/src/lib/{blog,recipes}/posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

export function entries() {
	return Object.keys(sources).map((path) => {
		const parts = path.split('/');
		return { kind: parts[3], slug: parts[5].slice(0, -3) };
	});
}

export const GET: RequestHandler = ({ params }) => {
	const source = sources['/src/lib/' + params.kind + '/posts/' + params.slug + '.md'];
	if (source === undefined) error(404, 'Unknown publication');
	return new Response(source, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
