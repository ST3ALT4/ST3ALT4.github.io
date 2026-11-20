<script lang="ts">
	import { page } from '$app/state';
	import { ROUTES } from '$lib/routes';
</script>

<svelte:head>
	<title>{page.status} — Page Not Found</title>
</svelte:head>

<div class="error-container">
	<div class="error-card">
		<span class="error-code">{page.status}</span>
		<h1 class="error-title">Page Not Found</h1>
		<p class="error-desc">
			The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
		</p>

		<div class="error-actions">
			<a href={ROUTES.home} class="btn btn-primary">Return Home</a>
			<a href={ROUTES.blog} class="btn btn-secondary">Browse Writing</a>
		</div>
	</div>
</div>

<style>
	.error-container {
		max-width: 36rem;
		margin: 0 auto;
		padding: 5rem 1.25rem;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 50vh;
	}

	.error-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 1.25rem;
		padding: 2.5rem 2rem;
		background-color: var(--bg-surface);
		border: 1px solid var(--line-color);
		border-radius: 12px;
		width: 100%;
	}

	.error-code {
		font-family: var(--font-mono);
		font-size: 3.5rem;
		font-weight: 800;
		color: var(--primary-color);
		line-height: 1;
	}

	.error-title {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--text-color);
	}

	.error-desc {
		margin: 0;
		font-size: 0.95rem;
		color: var(--text-muted);
		line-height: 1.6;
		max-width: 40ch;
	}

	.error-actions {
		display: flex;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		padding: 0.55rem 1.15rem;
		border-radius: 6px;
		font-size: 0.9rem;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.15s ease;
	}

	.btn-primary {
		background-color: var(--primary-color);
		color: #0c0b09;
		border: 1px solid var(--primary-color);
	}

	.btn-primary:hover {
		background-color: var(--primary-hover);
	}

	.btn-secondary {
		background-color: var(--bg-raised);
		color: var(--text-color);
		border: 1px solid var(--line-color);
	}

	.btn-secondary:hover {
		border-color: var(--primary-color);
	}
</style>
