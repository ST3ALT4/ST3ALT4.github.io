<script lang="ts">
	import { BLOG_CATEGORIES, type BlogPostMeta } from '$lib/types';
	import { ROUTES } from '$lib/routes';

	let { title, date, tags = [], slug, description, category }: BlogPostMeta = $props();

	let formattedDate = $derived.by(() => {
		if (!date) return '';
		const parsed = new Date(date);
		return isNaN(parsed.getTime())
			? date
			: parsed.toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'short',
					day: '2-digit'
				});
	});

	let categoryTitle = $derived(BLOG_CATEGORIES.find((c) => c.slug === category)?.title);
	let visibleTags = $derived(tags.filter((t) => t !== 'project'));
</script>

<a href={ROUTES.blogPost(slug)} class="post-row">
	<div class="post-meta">
		{#if formattedDate}
			<time datetime={date} class="label">{formattedDate}</time>
		{/if}
		{#if categoryTitle}
			<span class="label">{categoryTitle}</span>
		{/if}
	</div>

	<div class="post-body">
		<h3 class="post-title">{title}</h3>
		{#if description}
			<p class="post-desc">{description}</p>
		{/if}
		{#if visibleTags.length > 0}
			<p class="post-tags label">{visibleTags.join(' · ')}</p>
		{/if}
	</div>
</a>

<style>
	.post-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.5rem 2rem;
		padding: 1.75rem 0;
		border-bottom: 1px solid var(--rule-soft);
		color: var(--fg);
		text-decoration: none;
	}

	@media (min-width: 768px) {
		.post-row {
			grid-template-columns: repeat(12, minmax(0, 1fr));
		}
		.post-meta {
			grid-column: 1 / span 3;
		}
		.post-body {
			grid-column: 4 / span 9;
		}
	}

	.post-meta {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding-top: 0.45rem;
	}

	.post-title {
		font-family: var(--font-serif);
		font-size: var(--step-2);
		font-weight: 400;
		line-height: 1.15;
		letter-spacing: -0.02em;
		margin: 0;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.18em;
		transition: text-decoration-color 0.15s ease;
	}

	.post-row:hover .post-title {
		text-decoration-color: currentColor;
	}

	.post-desc {
		margin: 0.6rem 0 0;
		color: var(--muted);
		max-width: 58ch;
		line-height: 1.55;
	}

	.post-tags {
		margin-top: 0.85rem;
		text-transform: none;
		letter-spacing: 0.02em;
	}
</style>
