<script lang="ts">
	import Archive from '$lib/components/Archive.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<Archive items={data.items} kind="recipes" />
