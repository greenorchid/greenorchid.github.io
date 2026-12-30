// Script text is raw in HTML. Preserve delimiters through Svelte SSR and hydration.
export function schema(fields: Record<string, unknown>) {
	return JSON.stringify({ '@context': 'https://schema.org', ...fields })
		.replaceAll('&', '\\u0026')
		.replaceAll('<', '\\u003c');
}
