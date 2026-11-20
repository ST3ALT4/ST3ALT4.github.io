<script lang="ts">
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';

	const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="footer-container">
		<div class="footer-meta">
			<p class="copyright">
				© {currentYear}
				{profile.name}. All rights reserved.
			</p>
			<p class="colophon">Static, secure, and lightweight. Built with SvelteKit & Tailwind CSS.</p>
		</div>

		<div class="footer-links">
			<a href={profile.links.github} target="_blank" rel="noopener noreferrer" class="footer-link">
				GitHub
			</a>
			<a href={profile.links.email} class="footer-link"> Email </a>
			<a href={ROUTES.blog} class="footer-link"> Writing </a>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		width: 100%;
		border-top: 1px solid var(--line-color);
		margin-top: auto;
		background-color: var(--bg-surface);
	}

	.footer-container {
		width: 100%;
		padding: 2.5rem 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		justify-content: space-between;
		align-items: flex-start;
	}

	@media (min-width: 640px) {
		.footer-container {
			flex-direction: row;
			align-items: center;
		}
	}

	@media (min-width: 768px) {
		.footer-container {
			padding: 2.5rem 2.5rem;
		}
	}

	@media (min-width: 1280px) {
		.footer-container {
			padding: 2.5rem 3.5rem;
		}
	}

	.footer-meta {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.copyright {
		margin: 0;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--text-color);
	}

	.colophon {
		margin: 0;
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	.footer-links {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 1.25rem;
	}

	.footer-link {
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--text-muted);
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.footer-link:hover {
		color: var(--primary-color);
	}
</style>
