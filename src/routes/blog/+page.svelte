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

	function categoryCount(slug: string): number {
		if (slug === 'all') return data.posts.length;
		return data.posts.filter((p) => p.category === slug).length;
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
	<title>Writing — {profile.handle}</title>
	<meta
		name="description"
		content="Articles, technical notes, and logs on systems programming, compilers, and hardware."
	/>
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="label">Writing — {data.posts.length}</p>
		<h1 class="page-title">Notes <em>&amp;</em> logs</h1>
		<p class="lede">
			Architecture notes on local-first systems, Nix tooling, on-device ML, and engineering habits.
		</p>
	</header>

	<div class="controls">
		<div class="tabs" role="tablist" aria-label="Article categories">
			<button
				type="button"
				class="tab"
				onclick={() => selectCategory('all')}
				role="tab"
				aria-selected={selectedCategory === 'all'}
			>
				All<sup>{categoryCount('all')}</sup>
			</button>
			{#each BLOG_CATEGORIES as cat (cat.slug)}
				<button
					type="button"
					class="tab"
					onclick={() => selectCategory(cat.slug)}
					role="tab"
					aria-selected={selectedCategory === cat.slug}
				>
					{cat.title}<sup>{categoryCount(cat.slug)}</sup>
				</button>
			{/each}
		</div>

		<div class="search">
			<input
				type="text"
				placeholder="Search posts or tags"
				bind:value={searchQuery}
				class="search-input"
				aria-label="Search posts"
			/>
			{#if searchQuery}
				<button
					type="button"
					class="label text-button"
					onclick={() => (searchQuery = '')}
					aria-label="Clear search query"
				>
					Clear
				</button>
			{/if}
		</div>
	</div>

	<div class="posts">
		{#if filteredPosts.length > 0}
			{#each filteredPosts as post (post.slug)}
				<BlogCard {...post} />
			{/each}
		{:else}
			<div class="empty">
				<p class="empty-title">Nothing here.</p>
				<p class="empty-desc">No posts match that search. Try another keyword or category.</p>
				<button
					type="button"
					class="label text-button reset"
					onclick={() => {
						selectedCategory = 'all';
						searchQuery = '';
					}}
				>
					Clear filters →
				</button>
			</div>
		{/if}
	</div>
</div>

<style>
	.page-title em {
		font-style: italic;
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem 3rem;
		margin-top: clamp(2.5rem, 6vw, 4rem);
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--rule);
	}

	.search {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		flex: 0 1 18rem;
	}

	.search-input {
		flex: 1;
		min-width: 0;
		background: transparent;
		border: none;
		border-bottom: 1px solid var(--rule-soft);
		border-radius: 0;
		padding: 0.25rem 0;
		color: var(--fg);
		font-family: var(--font-serif);
		font-size: 1.05rem;
		font-style: italic;
		outline: none;
	}

	.search-input:focus {
		border-bottom-color: var(--fg);
	}

	.search-input::placeholder {
		color: var(--muted);
	}

	.text-button:hover {
		color: var(--fg);
	}

	.empty {
		padding: 4rem 0;
	}

	.empty-title {
		font-size: var(--step-3);
		letter-spacing: -0.02em;
		margin: 0;
	}

	.empty-desc {
		color: var(--muted);
		margin: 0.5rem 0 1.25rem;
	}
</style>
