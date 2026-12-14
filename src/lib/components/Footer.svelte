<script lang="ts">
	import { profile } from '$lib/profile';

	const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="footer-inner">
		<p class="signoff">
			Building something small and fast?
			<a href={profile.links.email} class="link"><em>Say hello.</em></a>
		</p>

		<div class="footer-row">
			<p class="label">© {currentYear} {profile.handle} — {profile.fullName}</p>
			<ul class="footer-links">
				<li>
					<a href={profile.links.github} target="_blank" rel="noopener noreferrer" class="label">
						GitHub ↗
					</a>
				</li>
				<li><a href={profile.links.email} class="label">Email</a></li>
				<li><span class="label">Press ⌘K or / to jump</span></li>
			</ul>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		width: 100%;
		margin-top: auto;
		border-top: 1px solid var(--rule);
	}

	.footer-inner {
		max-width: var(--page-max);
		margin: 0 auto;
		padding: clamp(2.5rem, 6vw, 4.5rem) var(--gutter) 2rem;
	}

	.signoff {
		font-family: var(--font-serif);
		font-size: var(--step-3);
		line-height: 1.1;
		letter-spacing: -0.025em;
		max-width: 22ch;
		margin: 0 0 clamp(2.5rem, 6vw, 4rem);
	}

	.footer-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1rem 2rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rule-soft);
	}

	.footer-links {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
	}

	.footer-links a {
		text-decoration: none;
	}

	.footer-links a:hover {
		color: var(--fg);
	}
</style>
