import { getAllPosts } from '$lib/blog/utils';
import { writing } from '$lib/fieldnotes';
export function load() {
	return { items: getAllPosts().map(writing) };
}
