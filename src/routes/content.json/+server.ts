import { json } from '@sveltejs/kit';
import { catalogue } from '$lib/server/publications';
export const prerender = true;
export function GET() {
	return json(catalogue());
}
