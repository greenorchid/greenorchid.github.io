import { getAllRecipes } from '$lib/recipes/utils';
import { summary } from '$lib/fieldnotes';
export function load() {
	return { items: getAllRecipes().map(summary) };
}
