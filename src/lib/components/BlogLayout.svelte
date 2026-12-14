<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ROUTES } from '$lib/routes';
	import { BLOG_CATEGORIES } from '$lib/types';

	interface Props {
		title?: string;
		date?: string;
		tags?: string[];
		category?: string;
		author?: string;
		children?: Snippet;
	}

	let { title, date, tags = [], category, author = 'Ani', children }: Props = $props();

	let formattedDate = $derived.by(() => {
		if (!date) return '';
		const parsed = new Date(date);
		return isNaN(parsed.getTime())
			? date
			: parsed.toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				});
	});

	let categoryTitle = $derived(BLOG_CATEGORIES.find((c) => c.slug === category)?.title ?? category);
</script>

<article id="top" class="article page">
	<header class="article-header">
		<a href={ROUTES.blog} class="label back-link">← Writing</a>

		{#if categoryTitle}
			<p class="label kicker">{categoryTitle}</p>
		{/if}

		{#if title}
			<h1 class="article-title">{title}</h1>
		{/if}

		<dl class="article-meta">
			{#if author}
				<div>
					<dt class="label">Author</dt>
					<dd>{author}</dd>
				</div>
			{/if}
			{#if formattedDate}
				<div>
					<dt class="label">Published</dt>
					<dd><time datetime={date}>{formattedDate}</time></dd>
				</div>
			{/if}
			{#if tags && tags.length > 0}
				<div>
					<dt class="label">Tags</dt>
					<dd class="mono">{tags.join(', ')}</dd>
				</div>
			{/if}
		</dl>
	</header>

	<div class="article-body prose">
		{@render children?.()}
	</div>

	<footer class="article-footer">
		<a href={ROUTES.blog} class="label back-link">← All writing</a>
		<a href="#top" class="label back-link">Top ↑</a>
	</footer>
</article>

<style>
	.article-header {
		max-width: 56rem;
	}

	.back-link {
		text-decoration: none;
	}

	.back-link:hover {
		color: var(--fg);
	}

	.kicker {
		margin-top: clamp(2.5rem, 6vw, 4rem);
	}

	.article-title {
		font-family: var(--font-serif);
		font-size: var(--step-4);
		font-weight: 400;
		line-height: 1.02;
		letter-spacing: -0.03em;
		margin: 0.75rem 0 0;
		text-wrap: balance;
	}

	.article-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 3rem;
		margin: 2.5rem 0 0;
		padding: 1rem 0 0;
		border-top: 1px solid var(--rule);
	}

	.article-meta dd {
		margin: 0.2rem 0 0;
		font-size: 1rem;
	}

	.article-meta dd.mono {
		font-size: var(--step--1);
	}

	.article-body {
		margin-top: clamp(3rem, 7vw, 5rem);
	}

	.article-body :global(> :first-child) {
		margin-top: 0;
	}

	.article-footer {
		display: flex;
		justify-content: space-between;
		max-width: var(--measure);
		margin-top: 4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rule);
	}
</style>
