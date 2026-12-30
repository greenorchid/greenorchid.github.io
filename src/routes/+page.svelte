<script lang="ts">
	import { schema } from '$lib/schema';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<link rel="canonical" href="https://behan.dev/" />
	<svelte:element this={'script'} type="application/ld+json">
		{schema({
			'@type': 'Person',
			name: 'Marc Behan',
			url: 'https://behan.dev/',
			jobTitle: 'Senior Manager, Platform Engineering',
			sameAs: ['https://www.linkedin.com/in/mpbehan', 'https://github.com/greenorchid']
		})}
	</svelte:element>

	<title>Marc Behan | Global Engineering Leadership</title><meta
		name="description"
		content="Marc Behan on leading global engineering teams, platform strategy and developer experience."
	/>
</svelte:head>
<main id="main-content">
	<div class="hero">
		<div>
			<small>GLOBAL ENGINEERING LEADERSHIP</small>
			<h1>Marc Behan<span>.</span></h1>
			<strong>Senior Manager, Platform Engineering</strong>
			<p>
				For over two decades, I’ve led global engineering teams at multinational companies. Today I
				work with technical leads and engineers to shape how teams deliver software.
			</p>
			<a class="cta" href="https://www.linkedin.com/in/mpbehan">Connect on LinkedIn ↗</a>
			<a href={resolve('/about')}>My experience →</a>
		</div>
		<svg aria-hidden="true" viewBox="0 0 400 240" fill="none" stroke="currentColor">
			{#each Array(42).keys() as i (i)}
				<path
					d={'M0 ' +
						(122 + i * 2.7) +
						' C110 ' +
						(210 + i) +
						' 80 ' +
						(14 + i * 4) +
						' 175 ' +
						(94 + i * 2) +
						' S260 ' +
						(-120 + i * 7) +
						' 400 ' +
						(104 + i * 3)}
				/>
			{/each}
		</svg>
	</div>
	<h2>How I lead</h2>
	<div class="facets">
		<div>
			<small>01 / PEOPLE</small>
			<h3>Set direction across teams</h3>
			<p>
				I bring technical leads and engineers together across squads to agree on a shared goal. I
				take responsibility for delivery, resolving competing priorities and giving teams the
				freedom to test ambitious ideas and change course as they learn.
			</p>
		</div>
		<div>
			<small>02 / PLATFORMS</small>
			<h3>Invest where platforms make a difference</h3>
			<p>
				I shape platform strategy around business priorities and the challenges engineers face
				across the organisation. I focus investment where shared capabilities can improve delivery
				at scale, balancing the freedom to innovate with the need to manage risk and meet security
				and regulatory obligations.
			</p>
		</div>
		<div>
			<small>03 / CULTURE</small>
			<h3>Make it safe to speak up</h3>
			<p>
				As a NeuroPositive Ambassador, I want people to feel as comfortable challenging my thinking
				as they do sharing their own ideas. I encourage teams to question assumptions, raise
				concerns early and learn from each other’s mistakes.
			</p>
		</div>
	</div>
	<h2>Selected Perspectives</h2>
	{#each data.posts as post (post.slug)}
		<a class="item" href={resolve('/blog/[slug]', { slug: post.slug })}>{post.title} →</a>
	{/each}
	<a href={resolve('/blog')}>Browse all {data.count} articles →</a>
</main>

<style>
	.facets {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
		gap: 1.75rem;
		margin: 1.6rem 0;
	}
	.facets h3 {
		font-size: 1.22rem;
		font-weight: 600;
		line-height: 1.25;
		margin-top: 0.7rem;
	}
	.facets p {
		margin: 0.65rem 0 0;
	}

	main {
		width: min(92%, 65rem);
		margin: 2rem auto 4rem;
		overflow-wrap: anywhere;
	}
	h1,
	h2,
	.item {
		font-family: Georgia, serif;
	}
	h1 {
		font-size: clamp(3rem, 8vw, 5.6rem);
		line-height: 1.15;
		letter-spacing: -0.05em;
		margin: 0.7rem 0;
	}
	h2 {
		font-size: 2rem;
		margin-top: 2rem;
		border-bottom: 1px solid;
	}
	p {
		max-width: 65ch;
		line-height: 1.7;
		margin: 1rem 0;
	}
	small,
	span,
	svg,
	a {
		color: light-dark(#086348, #80ebbd);
	}
	:global(.dark) main {
		color-scheme: dark;
	}
	small {
		letter-spacing: 0.12em;
	}
	a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
	a:hover {
		text-decoration: underline;
	}
	.cta {
		background: #086348;
		color: white;
		padding: 0.7rem 1rem;
		border-radius: 0.35rem;
		margin-right: 1rem;
	}
	.item {
		display: block;
		color: inherit;
		font-weight: 400;
		font-size: 1.3rem;
		padding: 1rem 0;
		border-bottom: 1px solid color-mix(in srgb, currentColor 22%, transparent);
	}
	svg {
		width: 75%;
		max-width: 19rem;
		margin: 1rem auto 0;
	}
	@media (min-width: 52rem) {
		.hero {
			display: grid;
			grid-template-columns: 55% 45%;
			align-items: center;
			margin: 4rem 0;
		}
		svg {
			width: 100%;
			max-width: none;
		}
	}
</style>
