<script lang="ts">
	import { onMount } from 'svelte';
	import BlogCard from '$lib/components/BlogCard.svelte';
	import { BLOG_CATEGORIES, type BlogPostMeta } from '$lib/types';
	import { profile } from '$lib/profile';

	let { data }: { data: { posts: BlogPostMeta[] } } = $props();

	let selectedCategory = $state('all');
	let searchQuery = $state('');

	onMount(() => {
		const hash = window.location.hash.replace('#', '');
		const params = new URLSearchParams(window.location.search);
		const catParam = params.get('cat') || hash;
		if (catParam && (catParam === 'all' || BLOG_CATEGORIES.some((c) => c.slug === catParam))) {
			selectedCategory = catParam;
		}
	});

	function selectCategory(slug: string) {
		selectedCategory = slug;
		if (slug === 'all') {
			window.history.replaceState({}, '', '/blog');
		} else {
			window.history.replaceState(
				{},
				'',
				`/blog?cat=${encodeURIComponent(slug)}#${encodeURIComponent(slug)}`
			);
		}
	}

	let filteredPosts = $derived.by(() => {
		let list = data.posts;
		if (selectedCategory !== 'all') {
			list = list.filter((p) => p.category === selectedCategory);
		}
		if (searchQuery.trim() !== '') {
			const q = searchQuery.toLowerCase().trim();
			list = list.filter(
				(p) =>
					p.title.toLowerCase().includes(q) ||
					p.description.toLowerCase().includes(q) ||
					p.tags.some((t) => t.toLowerCase().includes(q))
			);
		}
		return list;
	});
</script>

<svelte:head>
	<title>Writing — {profile.name}</title>
	<meta
		name="description"
		content="Articles, technical notes, and logs on systems programming, compilers, and hardware."
	/>
</svelte:head>

<div class="blog-index-container">
	<header class="blog-header">
		<h1 class="blog-title">Writing</h1>
		<p class="blog-subtitle">
			Technical articles, compiler explorations, productivity notes, and engineering logs.
		</p>
	</header>

	<!-- Filter & Search Controls -->
	<div class="blog-controls">
		<div class="category-tabs" role="tablist" aria-label="Article categories">
			<button
				type="button"
				class="cat-tab"
				class:active={selectedCategory === 'all'}
				onclick={() => selectCategory('all')}
				role="tab"
				aria-selected={selectedCategory === 'all'}
			>
				All
			</button>
			{#each BLOG_CATEGORIES as cat (cat.slug)}
				<button
					type="button"
					class="cat-tab"
					class:active={selectedCategory === cat.slug}
					onclick={() => selectCategory(cat.slug)}
					role="tab"
					aria-selected={selectedCategory === cat.slug}
				>
					{cat.title}
				</button>
			{/each}
		</div>

		<div class="search-box">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="search-icon"
			>
				<circle cx="11" cy="11" r="8"></circle>
				<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
			</svg>
			<input
				type="text"
				placeholder="Search posts or tags..."
				bind:value={searchQuery}
				class="search-input"
				aria-label="Search posts"
			/>
			{#if searchQuery}
				<button
					type="button"
					class="search-clear"
					onclick={() => (searchQuery = '')}
					aria-label="Clear search query"
				>
					✕
				</button>
			{/if}
		</div>
	</div>

	<!-- Posts List -->
	<main class="posts-section">
		{#if filteredPosts.length > 0}
			<div class="posts-grid">
				{#each filteredPosts as post (post.slug)}
					<BlogCard {...post} />
				{/each}
			</div>
		{:else}
			<div class="empty-state">
				<p class="empty-title">No articles found</p>
				<p class="empty-desc">
					No posts match your current search criteria. Try a different keyword or category.
				</p>
				<button
					type="button"
					class="reset-btn"
					onclick={() => {
						selectedCategory = 'all';
						searchQuery = '';
					}}
				>
					Clear filters
				</button>
			</div>
		{/if}
	</main>
</div>

<style>
	.blog-index-container {
		max-width: 64rem;
		margin: 0 auto;
		padding: 3rem 1.5rem 5rem;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	@media (min-width: 768px) {
		.blog-index-container {
			padding: 4rem 2.5rem 6rem;
		}
	}

	@media (min-width: 1280px) {
		.blog-index-container {
			padding: 4.5rem 3.5rem 6.5rem;
		}
	}

	.blog-header {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.blog-title {
		margin: 0;
		font-size: clamp(2.25rem, 5vw, 3rem);
		font-weight: 800;
		color: var(--text-color);
		letter-spacing: -0.02em;
	}

	.blog-subtitle {
		margin: 0;
		font-size: 1.05rem;
		color: var(--text-muted);
		max-width: 60ch;
		line-height: 1.6;
	}

	.blog-controls {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--line-color);
	}

	@media (min-width: 640px) {
		.blog-controls {
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
		}
	}

	.category-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.cat-tab {
		font-size: 0.85rem;
		font-weight: 500;
		padding: 0.35rem 0.75rem;
		border-radius: 6px;
		background: transparent;
		border: 1px solid var(--line-color);
		color: var(--text-muted);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.cat-tab:hover {
		color: var(--text-color);
		background-color: var(--bg-raised);
	}

	.cat-tab.active {
		color: var(--bg-color);
		background-color: var(--primary-color);
		border-color: var(--primary-color);
		font-weight: 600;
	}

	.search-box {
		position: relative;
		display: flex;
		align-items: center;
		min-width: 240px;
	}

	.search-icon {
		position: absolute;
		left: 0.75rem;
		color: var(--text-muted);
		pointer-events: none;
	}

	.search-input {
		width: 100%;
		padding: 0.45rem 2rem 0.45rem 2.25rem;
		font-size: 0.88rem;
		color: var(--text-color);
		background-color: var(--bg-surface);
		border: 1px solid var(--line-color);
		border-radius: 6px;
		outline: none;
		transition: border-color 0.15s ease;
	}

	.search-input:focus {
		border-color: var(--primary-color);
	}

	.search-clear {
		position: absolute;
		right: 0.6rem;
		background: none;
		border: none;
		color: var(--text-muted);
		font-size: 0.85rem;
		cursor: pointer;
		padding: 0.2rem;
	}

	.search-clear:hover {
		color: var(--text-color);
	}

	.posts-section {
		display: flex;
		flex-direction: column;
	}

	.posts-grid {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.empty-state {
		text-align: center;
		padding: 4rem 1.5rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		background-color: var(--bg-surface);
		border: 1px dashed var(--line-color);
		border-radius: 8px;
	}

	.empty-title {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
		color: var(--text-color);
	}

	.empty-desc {
		margin: 0;
		font-size: 0.92rem;
		color: var(--text-muted);
		max-width: 45ch;
	}

	.reset-btn {
		margin-top: 0.5rem;
		padding: 0.45rem 1rem;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--text-color);
		background-color: var(--bg-raised);
		border: 1px solid var(--line-bright);
		border-radius: 6px;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.reset-btn:hover {
		border-color: var(--primary-color);
	}
</style>
