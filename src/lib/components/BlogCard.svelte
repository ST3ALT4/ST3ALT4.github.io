<script lang="ts">
	import type { BlogPostMeta } from '$lib/types';

	let { title, date, tags = [], slug, description, category }: BlogPostMeta = $props();

	let formattedDate = $derived.by(() => {
		if (!date) return '';
		const parsed = new Date(date);
		return isNaN(parsed.getTime())
			? date
			: parsed.toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'short',
					day: 'numeric'
				});
	});
</script>

<article class="post-card">
	<div class="card-meta">
		{#if category}
			<span class="category-pill">{category}</span>
		{/if}
		{#if formattedDate}
			<time datetime={date} class="post-date">{formattedDate}</time>
		{/if}
	</div>

	<a href={`/blog/${slug}`} class="post-title-link">
		<h3 class="post-title">{title}</h3>
	</a>

	{#if description}
		<p class="post-desc">{description}</p>
	{/if}

	{#if tags && tags.length > 0}
		<div class="tags-row">
			{#each tags as tag (tag)}
				<span class="tag-chip">#{tag}</span>
			{/each}
		</div>
	{/if}
</article>

<style>
	.post-card {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 1.25rem;
		background-color: var(--bg-surface);
		border: 1px solid var(--line-color);
		border-radius: 8px;
		transition:
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	.post-card:hover {
		border-color: var(--primary-color);
	}

	.card-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-size: 0.8rem;
	}

	.category-pill {
		display: inline-block;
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

	.post-date {
		color: var(--text-muted);
		font-size: 0.825rem;
	}

	.post-title-link {
		text-decoration: none;
		color: inherit;
	}

	.post-title {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
		color: var(--text-color);
		letter-spacing: -0.01em;
		transition: color 0.15s ease;
	}

	.post-card:hover .post-title {
		color: var(--primary-color);
	}

	.post-desc {
		margin: 0;
		font-size: 0.92rem;
		color: var(--text-muted);
		line-height: 1.6;
	}

	.tags-row {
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
		padding: 0.1rem 0.4rem;
		border-radius: 4px;
		border: 1px solid var(--line-color);
	}
</style>
