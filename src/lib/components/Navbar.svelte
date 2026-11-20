<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { ROUTES } from '$lib/routes';

	let currentTheme = $state<'dark' | 'light'>('dark');
	let mobileMenuOpen = $state(false);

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

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
</script>

<header class="site-header">
	<nav class="nav-container" aria-label="Main Navigation">
		<a href={ROUTES.home} class="brand-link" onclick={closeMobileMenu}>
			<span class="brand-name">ani</span>
			<span class="brand-dot">.</span>
		</a>

		<div class="nav-links desktop-only">
			<a href={ROUTES.home} class="nav-item" class:active={page.url.pathname === '/'}> Home </a>
			<a href={ROUTES.about} class="nav-item" class:active={page.url.pathname === '/about'}>
				About
			</a>
			<a href={ROUTES.projects} class="nav-item" class:active={page.url.pathname === '/projects'}>
				Projects
			</a>
			<a href={ROUTES.blog} class="nav-item" class:active={page.url.pathname.startsWith('/blog')}>
				Blog
			</a>

			<button
				type="button"
				class="theme-toggle"
				onclick={toggleTheme}
				aria-label="Toggle color theme"
				title={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
			>
				{#if currentTheme === 'dark'}
					<!-- Sun icon -->
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="theme-icon"
					>
						<circle cx="12" cy="12" r="5"></circle>
						<line x1="12" y1="1" x2="12" y2="3"></line>
						<line x1="12" y1="21" x2="12" y2="23"></line>
						<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
						<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
						<line x1="1" y1="12" x2="3" y2="12"></line>
						<line x1="21" y1="12" x2="23" y2="12"></line>
						<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
						<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
					</svg>
				{:else}
					<!-- Moon icon -->
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="theme-icon"
					>
						<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
					</svg>
				{/if}
			</button>
		</div>

		<div class="mobile-controls mobile-only">
			<button
				type="button"
				class="theme-toggle"
				onclick={toggleTheme}
				aria-label="Toggle color theme"
			>
				{#if currentTheme === 'dark'}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="theme-icon"
					>
						<circle cx="12" cy="12" r="5"></circle>
						<line x1="12" y1="1" x2="12" y2="3"></line>
						<line x1="12" y1="21" x2="12" y2="23"></line>
						<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
						<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
						<line x1="1" y1="12" x2="3" y2="12"></line>
						<line x1="21" y1="12" x2="23" y2="12"></line>
						<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
						<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
					</svg>
				{:else}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="theme-icon"
					>
						<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
					</svg>
				{/if}
			</button>

			<button
				type="button"
				class="mobile-menu-btn"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-label="Toggle navigation menu"
				aria-expanded={mobileMenuOpen}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="menu-icon"
				>
					{#if mobileMenuOpen}
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					{:else}
						<line x1="3" y1="12" x2="21" y2="12"></line>
						<line x1="3" y1="6" x2="21" y2="6"></line>
						<line x1="3" y1="18" x2="21" y2="18"></line>
					{/if}
				</svg>
			</button>
		</div>
	</nav>

	{#if mobileMenuOpen}
		<div class="mobile-drawer mobile-only">
			<a
				href={ROUTES.home}
				class="mobile-nav-item"
				class:active={page.url.pathname === '/'}
				onclick={closeMobileMenu}
			>
				Home
			</a>
			<a
				href={ROUTES.about}
				class="mobile-nav-item"
				class:active={page.url.pathname === '/about'}
				onclick={closeMobileMenu}
			>
				About
			</a>
			<a
				href={ROUTES.projects}
				class="mobile-nav-item"
				class:active={page.url.pathname === '/projects'}
				onclick={closeMobileMenu}
			>
				Projects
			</a>
			<a
				href={ROUTES.blog}
				class="mobile-nav-item"
				class:active={page.url.pathname.startsWith('/blog')}
				onclick={closeMobileMenu}
			>
				Blog
			</a>
		</div>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		width: 100%;
		background-color: var(--header-bg);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--line-color);
		transition: border-color 0.2s ease;
	}

	.nav-container {
		width: 100%;
		padding: 0.85rem 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	@media (min-width: 768px) {
		.nav-container {
			padding: 0.85rem 2.5rem;
		}
	}

	@media (min-width: 1280px) {
		.nav-container {
			padding: 0.85rem 3.5rem;
		}
	}

	.brand-link {
		display: inline-flex;
		align-items: baseline;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 1.15rem;
		color: var(--text-color);
		text-decoration: none;
		letter-spacing: -0.02em;
	}

	.brand-dot {
		color: var(--primary-color);
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 1.75rem;
	}

	.nav-item {
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--text-muted);
		text-decoration: none;
		position: relative;
		padding: 0.25rem 0;
		transition: color 0.15s ease;
	}

	.nav-item:hover,
	.nav-item.active {
		color: var(--text-color);
	}

	.nav-item.active {
		font-weight: 600;
		color: var(--primary-color);
	}

	.nav-item.active::after {
		content: '';
		position: absolute;
		bottom: -2px;
		left: 0;
		right: 0;
		height: 2px;
		background-color: var(--primary-color);
		border-radius: 1px;
	}

	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		border-radius: 6px;
		border: 1px solid var(--card-border);
		background-color: var(--card-bg);
		color: var(--text-muted);
		cursor: pointer;
		transition: all 0.15s ease;
		padding: 0;
	}

	.theme-toggle:hover {
		color: var(--text-color);
		border-color: var(--line-color);
		background-color: var(--bg-surface);
	}

	.theme-icon {
		width: 16px;
		height: 16px;
	}

	.mobile-controls {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.mobile-menu-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		border-radius: 6px;
		border: 1px solid var(--card-border);
		background-color: var(--card-bg);
		color: var(--text-muted);
		cursor: pointer;
		padding: 0;
	}

	.mobile-menu-btn:hover {
		color: var(--text-color);
	}

	.menu-icon {
		width: 18px;
		height: 18px;
	}

	.mobile-drawer {
		display: flex;
		flex-direction: column;
		padding: 0.75rem 1.5rem 1.25rem;
		background-color: var(--bg-surface);
		border-bottom: 1px solid var(--line-color);
		gap: 0.5rem;
	}

	.mobile-nav-item {
		padding: 0.6rem 0.75rem;
		border-radius: 6px;
		font-size: 0.95rem;
		font-weight: 500;
		color: var(--text-muted);
		text-decoration: none;
		transition: all 0.15s ease;
	}

	.mobile-nav-item:hover,
	.mobile-nav-item.active {
		color: var(--text-color);
		background-color: var(--card-bg);
	}

	.mobile-nav-item.active {
		color: var(--primary-color);
		font-weight: 600;
	}

	.desktop-only {
		display: none;
	}

	.mobile-only {
		display: flex;
	}

	@media (min-width: 640px) {
		.desktop-only {
			display: flex;
		}

		.mobile-only {
			display: none;
		}
	}
</style>
