<script lang="ts">
	import { page } from '$app/state';
	import { ROUTES } from '$lib/routes';
</script>

<svelte:head>
	<title>{page.status} — {page.status === 404 ? 'Not found' : 'Error'}</title>
</svelte:head>

<div class="page error">
	<p class="label">Error</p>
	<h1 class="display code">{page.status}</h1>
	<p class="message">
		{#if page.status === 404}
			This page doesn’t exist, or it has <em>moved</em>.
		{:else}
			Something went <em>wrong</em>.
		{/if}
	</p>
	<p class="label actions">
		<a href={ROUTES.home}>← Index</a>
		<a href={ROUTES.projects}>Projects</a>
		<a href={ROUTES.blog}>Writing</a>
		<span>^K to jump</span>
	</p>
</div>

<style>
	.code {
		font-size: clamp(6rem, 26vw, 18rem);
		margin-top: 1rem;
		margin-left: -0.05em;
		font-variant-numeric: lining-nums;
	}

	.message {
		font-size: var(--step-2);
		letter-spacing: -0.015em;
		margin: 1.5rem 0 0;
		padding-top: 1.25rem;
		border-top: 1px solid var(--rule);
	}

	.message em {
		font-style: italic;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.75rem;
		margin-top: 2rem;
	}

	.actions a {
		color: var(--fg);
		text-decoration: none;
	}

	.actions a:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
</style>
