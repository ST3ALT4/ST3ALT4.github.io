<script lang="ts">
	import { page } from '$app/state';
	import { ROUTES } from '$lib/routes';

	interface Props {
		currentTheme: 'dark' | 'light';
		onToggleTheme: () => void;
		onOpenPalette: () => void;
	}

	let { currentTheme, onToggleTheme, onOpenPalette }: Props = $props();
	let mobileMenuOpen = $state(false);

	const links = [
		{ href: ROUTES.home, label: 'Index', match: (p: string) => p === '/' },
		{ href: ROUTES.projects, label: 'Projects', match: (p: string) => p === '/projects' },
		{ href: ROUTES.blog, label: 'Writing', match: (p: string) => p.startsWith('/blog') },
		{ href: ROUTES.about, label: 'About', match: (p: string) => p === '/about' }
	];

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
</script>

<header class="site-header">
	<nav class="nav" aria-label="Main navigation">
		<a href={ROUTES.home} class="brand" onclick={closeMobileMenu}>
			<span class="brand-name">ST3ALT4</span>
			<span class="brand-handle">Ani</span>
		</a>

		<ul class="nav-links desktop-only">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						class="nav-item"
						aria-current={link.match(page.url.pathname) ? 'page' : undefined}
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<div class="nav-tools">
			<button
				type="button"
				class="tool"
				onclick={onOpenPalette}
				aria-label="Open command palette"
				title="Quick jump (Ctrl+K or /)"
			>
				^K
			</button>
			<button
				type="button"
				class="tool"
				onclick={onToggleTheme}
				aria-label="Toggle color theme"
				title={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
			>
				{currentTheme === 'dark' ? 'Light' : 'Dark'}
			</button>
			<button
				type="button"
				class="tool mobile-only"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-label="Toggle navigation menu"
				aria-expanded={mobileMenuOpen}
			>
				{mobileMenuOpen ? 'Close' : 'Menu'}
			</button>
		</div>
	</nav>

	{#if mobileMenuOpen}
		<ul class="drawer mobile-only">
			{#each links as link, i (link.href)}
				<li>
					<a
						href={link.href}
						class="drawer-item"
						aria-current={link.match(page.url.pathname) ? 'page' : undefined}
						onclick={closeMobileMenu}
					>
						<span class="drawer-idx">0{i + 1}</span>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background-color: var(--bg);
		border-bottom: 1px solid var(--rule);
	}

	.nav {
		max-width: var(--page-max);
		margin: 0 auto;
		padding: 0 var(--gutter);
		height: 3.75rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.brand {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		color: var(--fg);
		text-decoration: none;
	}

	.brand-name {
		font-family: var(--font-serif);
		font-size: 1.35rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.brand-handle {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.nav-links {
		list-style: none;
		margin: 0 auto 0 0;
		padding: 0 0 0 2rem;
		gap: 1.75rem;
	}

	.nav-item,
	.tool {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
		text-decoration: none;
		padding: 0.25rem 0;
		border-bottom: 1px solid transparent;
	}

	.nav-item:hover,
	.tool:hover {
		color: var(--fg);
	}

	.nav-item[aria-current='page'] {
		color: var(--fg);
		border-bottom-color: var(--fg);
	}

	.nav-tools {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.tool {
		appearance: none;
		background: none;
		border-top: none;
		border-left: none;
		border-right: none;
		cursor: pointer;
	}

	.drawer {
		list-style: none;
		margin: 0;
		padding: 0.5rem var(--gutter) 1.5rem;
		border-top: 1px solid var(--rule-soft);
	}

	.drawer-item {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--rule-soft);
		font-family: var(--font-serif);
		font-size: 1.75rem;
		letter-spacing: -0.02em;
		color: var(--fg);
		text-decoration: none;
	}

	.drawer-item[aria-current='page'] {
		font-style: italic;
	}

	.drawer-idx {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--muted);
	}

	.desktop-only {
		display: none;
	}

	@media (min-width: 768px) {
		.desktop-only {
			display: flex;
		}
		.mobile-only {
			display: none;
		}
	}
</style>
