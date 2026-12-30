import { jsonFeed } from '$lib/server/publications';
export const prerender = true;
export function GET() {
	return new Response(jsonFeed(), {
		headers: { 'Content-Type': 'application/feed+json; charset=utf-8' }
	});
}
