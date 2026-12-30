import { getAllPosts, selectedPerspectives } from '$lib/blog/utils';
import { summary } from '$lib/fieldnotes';
export function load() {
	const posts = getAllPosts();
	return {
		count: posts.length,
		posts: selectedPerspectives(posts).map(summary)
	};
}
