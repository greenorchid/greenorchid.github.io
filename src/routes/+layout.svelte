<script lang="ts">
	import './layout.css';
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import AnimatedBackground from '$lib/components/AnimatedBackground.svelte';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="alternate" type="application/rss+xml" title="Fieldnotes" href="/rss.xml" />
	<link rel="alternate" type="application/feed+json" title="Fieldnotes" href="/feed.json" />
	<link rel="sitemap" type="application/xml" href="/sitemap.xml" />
	<link rel="icon" href={favicon} /><link
		rel="alternate"
		type="application/json"
		title="Writing and recipes"
		href="/content.json"
	/>
</svelte:head>

<div
	class="relative min-h-screen transition-colors duration-300"
	style="background-color: transparent; color: var(--text-primary);"
>
	<div
		class="pointer-events-none fixed inset-0 -z-50 h-full w-full"
		style="background-color: var(--bg-primary); opacity: var(--overlay-opacity);"
	></div>
	<AnimatedBackground />

	<div class="flex min-h-screen flex-col"><Header />{@render children()}<Footer /></div>
</div>
