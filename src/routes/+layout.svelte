<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import { profile } from '$lib/profile';
	import type { BlogPostMeta } from '$lib/types';

	interface Props {
		data: { posts: BlogPostMeta[] };
		children: Snippet;
	}

	let { data, children }: Props = $props();

	let currentTheme = $state<'dark' | 'light'>('dark');
	let paletteOpen = $state(false);

	onMount(() => {
		const theme = document.documentElement.getAttribute('data-theme');
		if (theme === 'light' || theme === 'dark') {
			currentTheme = theme;
		}
	});

	function toggleTheme() {
		const next = currentTheme === 'dark' ? 'light' : 'dark';
		currentTheme = next;
		document.documentElement.setAttribute('data-theme', next);
		try {
			localStorage.setItem('theme', next);
		} catch {
			/* ignore */
		}
	}

	function handleGlobalKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			paletteOpen = !paletteOpen;
			return;
		}

		if (e.key === '/' && !paletteOpen) {
			const target = e.target as HTMLElement | null;
			const tag = target?.tagName?.toLowerCase();
			if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
				return;
			}
			e.preventDefault();
			paletteOpen = true;
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

<svelte:head>
	<title>{profile.handle} — Systems, Edge AI & Silicon</title>
	<link rel="icon" href="/favicon.svg" />
	<meta name="description" content={profile.bio} />
</svelte:head>

<div class="site-wrapper">
	<Navbar {currentTheme} onToggleTheme={toggleTheme} onOpenPalette={() => (paletteOpen = true)} />
	<main class="main-content">
		{@render children()}
	</main>
	<Footer />
	<CommandPalette
		open={paletteOpen}
		posts={data.posts}
		onClose={() => (paletteOpen = false)}
		onToggleTheme={toggleTheme}
	/>
</div>

<style>
	.site-wrapper {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		background-color: var(--bg);
		color: var(--fg);
	}

	.main-content {
		flex: 1;
		width: 100%;
		display: flex;
		flex-direction: column;
	}
</style>
