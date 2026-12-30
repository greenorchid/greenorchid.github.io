import { sitemap } from '$lib/server/publications';
export const prerender = true;
export function GET() {
	return new Response(sitemap(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
