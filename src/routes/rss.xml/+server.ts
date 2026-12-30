import { rss } from '$lib/server/publications';
export const prerender = true;
export function GET() {
	return new Response(rss(), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
