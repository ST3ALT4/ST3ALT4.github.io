<script lang="ts">
	import { goto } from '$app/navigation';
	import { projects } from '$lib/projects';
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';
	import type { BlogPostMeta } from '$lib/types';

	interface Props {
		open: boolean;
		posts: BlogPostMeta[];
		onClose: () => void;
		onToggleTheme: () => void;
	}

	let { open, posts, onClose, onToggleTheme }: Props = $props();

	let query = $state('');
	let selectedIndex = $state(0);
	let inputEl = $state<HTMLInputElement | null>(null);
	let copiedEmail = $state(false);

	interface PaletteItem {
		id: string;
		group: 'Navigation' | 'Projects' | 'Writing' | 'Actions';
		title: string;
		subtitle?: string;
		keywords?: string;
		action: () => void;
	}

	let allItems = $derived.by<PaletteItem[]>(() => {
		const navItems: PaletteItem[] = [
			{
				id: 'nav-home',
				group: 'Navigation',
				title: 'Home',
				subtitle: '~/',
				action: () => goto(ROUTES.home)
			},
			{
				id: 'nav-projects',
				group: 'Navigation',
				title: 'Projects',
				subtitle: '~/projects',
				action: () => goto(ROUTES.projects)
			},
			{
				id: 'nav-about',
				group: 'Navigation',
				title: 'About & Skills',
				subtitle: '~/about',
				action: () => goto(ROUTES.about)
			},
			{
				id: 'nav-blog',
				group: 'Navigation',
				title: 'Writing',
				subtitle: '~/blog',
				action: () => goto(ROUTES.blog)
			}
		];

		const projectItems: PaletteItem[] = projects.map((p) => ({
			id: `prj-${p.slug}`,
			group: 'Projects',
			title: p.shortName,
			subtitle: p.tagline,
			keywords: `${p.name} ${p.stack.join(' ')} ${p.domain}`,
			action: () => goto(`${ROUTES.projects}#${p.slug}`)
		}));

		const postItems: PaletteItem[] = posts.map((post) => ({
			id: `post-${post.slug}`,
			group: 'Writing',
			title: post.title,
			subtitle: post.date,
			keywords: `${post.description} ${post.tags.join(' ')}`,
			action: () => goto(ROUTES.blogPost(post.slug))
		}));

		const actionItems: PaletteItem[] = [
			{
				id: 'act-theme',
				group: 'Actions',
				title: 'Toggle Color Theme',
				subtitle: 'Switch dark / light',
				action: () => onToggleTheme()
			},
			{
				id: 'act-email',
				group: 'Actions',
				title: copiedEmail ? 'Copied Email!' : 'Copy Email Address',
				subtitle: 'anikait.work@gmail.com',
				action: () => {
					navigator.clipboard?.writeText('anikait.work@gmail.com');
					copiedEmail = true;
					setTimeout(() => {
						copiedEmail = false;
					}, 1500);
				}
			},
			{
				id: 'act-github',
				group: 'Actions',
				title: 'Open GitHub Profile',
				subtitle: 'github.com/ST3ALT4',
				action: () => window.open(profile.links.github, '_blank', 'noopener,noreferrer')
			}
		];

		return [...navItems, ...projectItems, ...postItems, ...actionItems];
	});

	let filteredItems = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return allItems;
		return allItems.filter(
			(item) =>
				item.title.toLowerCase().includes(q) ||
				(item.subtitle?.toLowerCase().includes(q) ?? false) ||
				(item.keywords?.toLowerCase().includes(q) ?? false)
		);
	});

	$effect(() => {
		if (open) {
			query = '';
			selectedIndex = 0;
			requestAnimationFrame(() => inputEl?.focus());
		}
	});

	$effect(() => {
		if (selectedIndex >= filteredItems.length) {
			selectedIndex = Math.max(0, filteredItems.length - 1);
		}
	});

	function executeItem(item: PaletteItem) {
		item.action();
		if (item.id !== 'act-email') {
			onClose();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!open) return;

		if (e.key === 'Escape') {
			e.preventDefault();
			onClose();
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (filteredItems.length > 0) {
				selectedIndex = (selectedIndex + 1) % filteredItems.length;
			}
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (filteredItems.length > 0) {
				selectedIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
			}
		} else if (e.key === 'Enter') {
			e.preventDefault();
			const item = filteredItems[selectedIndex];
			if (item) executeItem(item);
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		class="palette-backdrop"
		role="dialog"
		aria-modal="true"
		aria-label="Command palette"
		tabindex="-1"
		onclick={(e) => {
			if (e.target === e.currentTarget) onClose();
		}}
		onkeydown={() => {}}
	>
		<div class="palette-modal">
			<div class="palette-input-row">
				<span class="palette-prompt">&gt;</span>
				<input
					bind:this={inputEl}
					bind:value={query}
					type="text"
					class="palette-input"
					placeholder="Jump to page, project, article, or action..."
					aria-label="Search commands"
				/>
				<button type="button" class="palette-esc" onclick={onClose}>ESC</button>
			</div>

			<div class="palette-results">
				{#if filteredItems.length === 0}
					<div class="palette-empty">No matching routes, projects, or articles.</div>
				{:else}
					{#each filteredItems as item, idx (item.id)}
						{#if idx === 0 || filteredItems[idx - 1].group !== item.group}
							<div class="palette-group-label">{item.group}</div>
						{/if}
						<button
							type="button"
							class="palette-item"
							class:selected={idx === selectedIndex}
							onmouseenter={() => (selectedIndex = idx)}
							onclick={() => executeItem(item)}
						>
							<span class="item-title">{item.title}</span>
							{#if item.subtitle}
								<span class="item-subtitle">{item.subtitle}</span>
							{/if}
						</button>
					{/each}
				{/if}
			</div>

			<div class="palette-footer">
				<span><kbd>↑↓</kbd> navigate</span>
				<span><kbd>↵</kbd> select</span>
				<span><kbd>esc</kbd> close</span>
			</div>
		</div>
	</div>
{/if}

<style>
	.palette-backdrop {
		position: fixed;
		inset: 0;
		z-index: 100;
		background-color: color-mix(in srgb, var(--bg) 80%, transparent);
		display: flex;
		align-items: flex-start;
		justify-content: center;
		padding: 12vh 1rem 1rem;
	}

	.palette-modal {
		width: 100%;
		max-width: 40rem;
		background-color: var(--bg);
		border: 1px solid var(--fg);
		display: flex;
		flex-direction: column;
		max-height: 70vh;
	}

	.palette-input-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem 1.25rem;
		border-bottom: 1px solid var(--fg);
	}

	.palette-prompt {
		font-family: var(--font-mono);
		color: var(--muted);
	}

	.palette-input {
		flex: 1;
		min-width: 0;
		background: transparent;
		border: none;
		outline: none;
		color: var(--fg);
		font-family: var(--font-serif);
		font-size: 1.35rem;
		letter-spacing: -0.01em;
	}

	.palette-input::placeholder {
		color: var(--muted);
		font-style: italic;
	}

	.palette-esc {
		appearance: none;
		background: none;
		border: 1px solid var(--rule-soft);
		padding: 0.15rem 0.4rem;
		font-family: var(--font-mono);
		font-size: 0.65rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		cursor: pointer;
	}

	.palette-esc:hover {
		color: var(--fg);
		border-color: var(--fg);
	}

	.palette-results {
		overflow-y: auto;
		padding: 0.5rem 0;
	}

	.palette-group-label {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
		padding: 0.85rem 1.25rem 0.35rem;
	}

	.palette-item {
		appearance: none;
		width: 100%;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.55rem 1.25rem;
		background: none;
		border: none;
		text-align: left;
		color: var(--fg);
		cursor: pointer;
	}

	.palette-item.selected {
		background-color: var(--fg);
		color: var(--bg);
	}

	.item-title {
		font-family: var(--font-serif);
		font-size: 1.05rem;
	}

	.item-subtitle {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		opacity: 0.7;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 55%;
	}

	.palette-empty {
		padding: 2rem 1.25rem;
		font-style: italic;
		color: var(--muted);
	}

	.palette-footer {
		display: flex;
		gap: 1.25rem;
		padding: 0.65rem 1.25rem;
		border-top: 1px solid var(--rule-soft);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--muted);
	}

	.palette-footer kbd {
		font-family: inherit;
		color: var(--fg);
	}
</style>
