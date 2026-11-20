<script lang="ts">
	import { projects } from '$lib/projects';
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';
</script>

<svelte:head>
	<title>Projects — {profile.name}</title>
	<meta
		name="description"
		content="Systems, GPU, and embedded projects by Ani: LLVM debuggers, CUDA kernels, FreeRTOS firmware, and Linux daemons."
	/>
</svelte:head>

<div class="projects-page">
	<!-- Page Header -->
	<header class="page-header">
		<h1 class="page-title">Projects</h1>
		<p class="page-subtitle">
			Low-level execution tracers, custom CUDA kernels, embedded FreeRTOS firmware, and Linux
			systems tooling.
		</p>
	</header>

	<!-- Projects List -->
	<div class="projects-list">
		{#each projects as project (project.slug)}
			<article class="project-card">
				<div class="card-header">
					<div class="header-main">
						<h2 class="project-name">{project.name}</h2>
						<p class="project-tagline">{project.tagline}</p>
					</div>

					{#if project.href}
						<a
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							class="repo-btn"
							aria-label={`View ${project.name} source code on GitHub`}
						>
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
							>
								<path
									d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
								></path>
							</svg>
							<span>Source Code</span>
						</a>
					{/if}
				</div>

				<div class="stack-list">
					{#each project.stack as tech (tech)}
						<span class="stack-badge">{tech}</span>
					{/each}
				</div>

				<p class="project-desc">{project.description}</p>

				{#if project.highlights && project.highlights.length > 0}
					<div class="highlights-section">
						<h3 class="highlights-heading">Key Technical Details</h3>
						<ul class="highlights-list">
							{#each project.highlights as highlight (highlight)}
								<li class="highlight-item">
									<span class="bullet-marker">›</span>
									<span class="highlight-text">{highlight}</span>
								</li>
							{/each}
						</ul>
					</div>
				{/if}
			</article>
		{/each}
	</div>

	<!-- Bottom Section -->
	<div class="page-cta">
		<p class="cta-text">
			Looking for more code or low-level experiments? Explore my public repositories on GitHub.
		</p>
		<div class="cta-actions">
			<a
				href={profile.links.github}
				target="_blank"
				rel="noopener noreferrer"
				class="btn btn-primary"
			>
				Visit GitHub
			</a>
			<a href={ROUTES.about} class="btn btn-secondary"> View Technical Skills </a>
		</div>
	</div>
</div>

<style>
	.projects-page {
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		padding: 3rem 1.5rem 5rem;
		display: flex;
		flex-direction: column;
		gap: 3.5rem;
	}

	@media (min-width: 768px) {
		.projects-page {
			padding: 4rem 2.5rem 6rem;
			gap: 4.5rem;
		}
	}

	@media (min-width: 1280px) {
		.projects-page {
			padding: 4.5rem 3.5rem 6.5rem;
		}
	}

	/* Header */
	.page-header {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		border-bottom: 1px solid var(--line-color);
		padding-bottom: 2rem;
	}

	.page-title {
		font-family: var(--font-mono);
		font-size: clamp(2rem, 4vw, 2.75rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		color: var(--text-color);
		margin: 0;
	}

	.page-subtitle {
		font-size: 1.05rem;
		color: var(--text-muted);
		margin: 0;
		max-width: 48rem;
	}

	/* Projects List */
	.projects-list {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.project-card {
		padding: 1.75rem;
		border-radius: 8px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		transition: border-color 0.2s ease;
	}

	.project-card:hover {
		border-color: var(--line-color);
	}

	.card-header {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		justify-content: space-between;
		align-items: flex-start;
	}

	@media (min-width: 640px) {
		.card-header {
			flex-direction: row;
			align-items: flex-start;
		}
	}

	.header-main {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.project-name {
		font-family: var(--font-mono);
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0;
	}

	.project-tagline {
		font-size: 0.925rem;
		font-weight: 500;
		color: var(--primary-color);
		margin: 0;
	}

	.repo-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.45rem 0.85rem;
		border-radius: 6px;
		background-color: var(--bg-surface);
		border: 1px solid var(--card-border);
		font-family: var(--font-mono);
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--text-muted);
		text-decoration: none;
		transition: all 0.15s ease;
		flex-shrink: 0;
	}

	.repo-btn:hover {
		color: var(--text-color);
		border-color: var(--line-color);
		transform: translateY(-1px);
	}

	.stack-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.stack-badge {
		font-family: var(--font-mono);
		font-size: 0.775rem;
		padding: 0.2rem 0.55rem;
		border-radius: 4px;
		background-color: var(--bg-surface);
		border: 1px solid var(--card-border);
		color: var(--text-muted);
	}

	.project-desc {
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--text-muted);
		margin: 0;
	}

	/* Highlights */
	.highlights-section {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding-top: 0.5rem;
		border-top: 1px dashed var(--line-color);
	}

	.highlights-heading {
		font-family: var(--font-mono);
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-muted);
		margin: 0;
	}

	.highlights-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.highlight-item {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--text-muted);
	}

	.bullet-marker {
		font-family: var(--font-mono);
		font-size: 1rem;
		font-weight: 700;
		color: var(--primary-color);
		line-height: 1.35;
	}

	.highlight-text {
		flex: 1;
	}

	/* CTA */
	.page-cta {
		padding: 2rem;
		border-radius: 8px;
		background-color: var(--bg-surface);
		border: 1px solid var(--line-color);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 1.25rem;
	}

	@media (min-width: 640px) {
		.page-cta {
			flex-direction: row;
			justify-content: space-between;
			text-align: left;
		}
	}

	.cta-text {
		font-size: 0.95rem;
		font-weight: 500;
		color: var(--text-color);
		margin: 0;
		max-width: 32rem;
	}

	.cta-actions {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		padding: 0.55rem 1.15rem;
		border-radius: 6px;
		font-size: 0.875rem;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.15s ease;
		cursor: pointer;
	}

	.btn-primary {
		background-color: var(--primary-color);
		color: var(--bg-color);
		border: 1px solid var(--primary-color);
	}

	.btn-primary:hover {
		filter: brightness(1.1);
	}

	.btn-secondary {
		background-color: var(--card-bg);
		color: var(--text-color);
		border: 1px solid var(--card-border);
	}

	.btn-secondary:hover {
		background-color: var(--bg-surface);
		border-color: var(--line-color);
	}
</style>
