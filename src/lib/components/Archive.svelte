<script lang="ts">
	import { SvelteMap } from 'svelte/reactivity';
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { topics, type summary } from '$lib/fieldnotes';
	type Item = ReturnType<typeof summary> & { categories?: string[] };
	let { items, kind }: { items: Item[]; kind: 'blog' | 'recipes' } = $props();
	const title = $derived(kind === 'blog' ? 'Fieldnotes' : 'Recipes');
	let ready = $state(false),
		query = $state(''),
		topic = $state(''),
		tagQuery = $state(''),
		selected = $state<string[]>([]);
	onMount(() => {
		ready = true;
	});
	const norm = (s: string) => s.toLowerCase().trim();
	const matches = $derived(
		items.filter(
			(p) =>
				(!topic || p.categories?.includes(topic)) &&
				selected.every((t) => p.tags.some((x) => norm(x) === norm(t))) &&
				norm(query)
					.split(/\s+/)
					.every((w) => norm([p.title, p.excerpt, ...p.tags].join(' ')).includes(w))
		)
	);
	const tags = $derived.by(() => {
		const counts = new SvelteMap<string, { name: string; count: number }>();
		for (const p of matches)
			for (const name of p.tags) {
				const key = norm(name);
				if (!key.includes(norm(tagQuery)) || selected.some((t) => norm(t) === key)) continue;
				counts.set(key, { name, count: (counts.get(key)?.count ?? 0) + 1 });
			}
		return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
	});
	function reset() {
		topic = query = tagQuery = '';
		selected = [];
	}
</script>

<svelte:head><title>{title} | Marc Behan</title></svelte:head>
<main id="main-content">
	<h1>{title}</h1>
	{#if ready}
		{#if kind === 'blog'}
			<div class="filters">
				{#each ['', ...Object.keys(topics)] as name (name)}
					<button
						aria-pressed={topic === name}
						onclick={() => {
							topic = name;
							selected = [];
							tagQuery = '';
						}}
					>
						{name || 'All writing'}
					</button>
				{/each}
			</div>
		{/if}
		<input
			type="search"
			aria-label="Search {title}"
			placeholder="Search titles, summaries and tags"
			bind:value={query}
		/>
		<details>
			<summary>Filter by tag {selected.length ? '(' + selected.length + ')' : ''}</summary>
			<input type="search" aria-label="Find a tag" placeholder="Find a tag" bind:value={tagQuery} />
			<div class="filters tags">
				{#each tags as tag (tag.name)}
					<button
						onclick={() => {
							selected = [...selected, tag.name];
							tagQuery = '';
						}}
					>
						{tag.name} · {tag.count}
					</button>
				{:else}No further matching tags.
				{/each}
			</div>
		</details>
		<div class="filters">
			{#each selected as tag (tag)}
				<button
					aria-label="Remove {tag}"
					onclick={() => (selected = selected.filter((t) => t !== tag))}
				>
					{tag} ×
				</button>
			{/each}
			{#if query || topic || selected.length || tagQuery}<button onclick={reset}>
					Clear filters
				</button>{/if}
		</div>
	{/if}
	<p aria-live="polite">
		{matches.length} of {items.length}
		{kind === 'blog' ? 'articles' : 'recipes'}{selected.length > 1
			? ' · Matching all selected tags'
			: ''}
	</p>
	{#each matches as item (item.slug)}
		<article>
			<time datetime={item.date}>{item.date.slice(0, 10)}</time>
			<h2>
				<a
					href={kind === 'blog'
						? resolve('/blog/[slug]', { slug: item.slug })
						: resolve('/recipes/[slug]', { slug: item.slug })}
				>
					{item.title}
				</a>
			</h2>
			<p>{item.excerpt}</p>
			<small>{item.tags.slice(0, 3).join(' · ')}</small>
		</article>
	{:else}<p>Try a shorter search or remove a filter.</p>{/each}
</main>

<style>
	main {
		width: min(92%, 54rem);
		margin: 2rem auto;
		overflow-wrap: anywhere;
	}
	h1,
	h2 {
		font-family: Georgia, serif;
		line-height: 1.15;
	}
	h1 {
		font-size: clamp(2.6rem, 8vw, 5rem);
		margin-bottom: 1.5rem;
	}
	h2 {
		font-size: 1.65rem;
		margin: 0.5rem 0;
	}
	article {
		padding: 1.4rem 0;
		border-top: 1px solid currentColor;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 0.75rem 0;
	}
	.tags {
		max-height: 14rem;
		overflow: auto;
	}
	summary,
	button,
	input {
		min-height: 44px;
		padding: 0.65rem;
		cursor: pointer;
	}
	input,
	button {
		border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
		border-radius: 0.5rem;
	}
	input {
		width: 100%;
		cursor: text;
	}
	button {
		font-size: 0.92rem;
	}
	button[aria-pressed='true'] {
		background: #086348;
		color: white;
	}
	a:hover,
	button:hover {
		text-decoration: underline;
	}
	p {
		margin: 0.65rem 0;
		line-height: 1.6;
	}
	time,
	small {
		font: 0.85rem monospace;
	}
</style>
