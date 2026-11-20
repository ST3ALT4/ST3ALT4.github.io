<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ROUTES } from '$lib/routes';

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
</script>

<article class="article-container">
	<header class="article-header">
		<a href={ROUTES.blog} class="back-link">
			<span class="back-arrow">←</span>
			<span>Back to writing</span>
		</a>

		{#if category}
			<span class="category-badge">{category}</span>
		{/if}

		{#if title}
			<h1 class="article-title">{title}</h1>
		{/if}

		<div class="article-meta">
			{#if formattedDate}
				<time datetime={date} class="meta-date">{formattedDate}</time>
			{/if}
			{#if author}
				<span class="meta-sep">·</span>
				<span class="meta-author">By {author}</span>
			{/if}
		</div>

		{#if tags && tags.length > 0}
			<div class="tags-container">
				{#each tags as tag (tag)}
					<span class="tag-chip">#{tag}</span>
				{/each}
			</div>
		{/if}
	</header>

	<div class="article-body prose">
		{@render children?.()}
	</div>

	<footer class="article-footer">
		<a href={ROUTES.blog} class="back-link">
			<span class="back-arrow">←</span>
			<span>Back to all posts</span>
		</a>
	</footer>
</article>

<style>
	.article-container {
		max-width: 48rem;
		margin: 0 auto;
		padding: 2.5rem 1.25rem 4rem;
		width: 100%;
	}

	.article-header {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 2.5rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--line-color);
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--text-muted);
		text-decoration: none;
		margin-bottom: 0.5rem;
		transition: color 0.15s ease;
	}

	.back-link:hover {
		color: var(--primary-color);
	}

	.back-arrow {
		font-size: 1.1em;
	}

	.category-badge {
		align-self: flex-start;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--primary-color);
		background-color: var(--primary-muted);
		padding: 0.15rem 0.5rem;
		border-radius: 4px;
	}

	.article-title {
		margin: 0;
		font-size: clamp(2rem, 4vw, 2.75rem);
		font-weight: 700;
		color: var(--text-color);
		line-height: 1.2;
		letter-spacing: -0.02em;
	}

	.article-meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: var(--text-muted);
	}

	.meta-sep {
		color: var(--line-bright);
	}

	.tags-container {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.25rem;
	}

	.tag-chip {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--text-muted);
		background-color: var(--bg-raised);
		padding: 0.1rem 0.45rem;
		border-radius: 4px;
		border: 1px solid var(--line-color);
	}

	.article-body {
		width: 100%;
		font-size: 1.05rem;
		line-height: 1.8;
	}

	.article-footer {
		margin-top: 3.5rem;
		padding-top: 2rem;
		border-top: 1px solid var(--line-color);
	}
</style>
