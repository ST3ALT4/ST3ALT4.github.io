<script lang="ts">
	import { projects } from '$lib/projects';
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';
	import type { ProjectDomain } from '$lib/types';

	let selectedDomain = $state<'all' | ProjectDomain>('all');

	const domainLabels: Record<'all' | ProjectDomain, string> = {
		all: 'All',
		systems: 'Systems & Tooling',
		'gpu-ai': 'GPU & AI',
		embedded: 'Embedded & Hardware'
	};

	let filteredProjects = $derived(
		selectedDomain === 'all' ? projects : projects.filter((p) => p.domain === selectedDomain)
	);

	function domainCount(domain: 'all' | ProjectDomain): number {
		if (domain === 'all') return projects.length;
		return projects.filter((p) => p.domain === domain).length;
	}

	const pad = (n: number) => String(n).padStart(2, '0');
</script>

<svelte:head>
	<title>Projects — {profile.handle}</title>
	<meta
		name="description"
		content="Systems, GPU, and embedded projects by ST3ALT4 (Ani): Rust agents, LLVM/DAP debuggers, CUDA kernels, FreeRTOS firmware, and Linux daemons."
	/>
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="label">Projects — {projects.length}</p>
		<h1 class="page-title">Systems, hardware <em>&amp;</em> tooling</h1>
		<p class="lede">
			Low-level execution tracers, local-first Rust daemons, custom CUDA kernels, and embedded
			FreeRTOS firmware.
		</p>

		<div class="tabs filter" role="tablist" aria-label="Filter projects by domain">
			{#each ['all', 'systems', 'gpu-ai', 'embedded'] as const as domain (domain)}
				<button
					type="button"
					class="tab"
					onclick={() => (selectedDomain = domain)}
					role="tab"
					aria-selected={selectedDomain === domain}
				>
					{domainLabels[domain]}<sup>{domainCount(domain)}</sup>
				</button>
			{/each}
		</div>
	</header>

	<div class="project-list">
		{#each filteredProjects as project, idx (project.slug)}
			<article id={project.slug} class="project split">
				<aside class="split-aside project-aside">
					<p class="project-idx">{pad(idx + 1)}</p>
					<p class="label">{domainLabels[project.domain]}</p>
					{#if project.blogSlug || project.href}
						<p class="label project-actions">
							{#if project.blogSlug}
								<a href={ROUTES.blogPost(project.blogSlug)}>Write-up →</a>
							{/if}
							{#if project.href}
								<a
									href={project.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`View ${project.name} source code on GitHub`}
								>
									Source ↗
								</a>
							{/if}
						</p>
					{/if}
				</aside>

				<div class="split-main">
					<h2 class="project-name">{project.name}</h2>
					<p class="project-tagline">{project.tagline}</p>

					{#if project.metrics && project.metrics.length > 0}
						<p class="mono project-metrics">{project.metrics.join('  /  ')}</p>
					{/if}

					<p class="project-desc">{project.description}</p>

					{#if project.pipeline}
						<figure class="pipeline" aria-label="Architecture dataflow">
							<figcaption class="label">Flow</figcaption>
							<code>{project.pipeline}</code>
						</figure>
					{/if}

					{#if project.highlights && project.highlights.length > 0}
						<ul class="highlights">
							{#each project.highlights as highlight (highlight)}
								<li>{highlight}</li>
							{/each}
						</ul>
					{/if}

					<p class="label stack">{project.stack.join(' · ')}</p>
				</div>
			</article>
		{/each}
	</div>

	<p class="closing">
		The rest lives on <a
			href={profile.links.github}
			target="_blank"
			rel="noopener noreferrer"
			class="link">GitHub ↗</a
		>; the skill matrix is on the <a href={ROUTES.about} class="link">about page</a>.
	</p>
</div>

<style>
	.page-title em {
		font-style: italic;
	}

	.filter {
		margin-top: clamp(2.5rem, 6vw, 4rem);
	}

	.project-list {
		margin-top: 1.5rem;
	}

	.project {
		padding: clamp(2rem, 5vw, 3.5rem) 0;
		border-top: 1px solid var(--rule);
	}

	.project-aside {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.project-idx {
		font-family: var(--font-serif);
		font-size: var(--step-3);
		line-height: 1;
		font-variant-numeric: lining-nums tabular-nums;
		margin: 0 0 0.5rem;
	}

	.project-actions {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin-top: 0.75rem;
	}

	.project-actions a {
		color: var(--fg);
		text-decoration: none;
	}

	.project-actions a:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	.project-name {
		font-family: var(--font-serif);
		font-size: var(--step-3);
		font-weight: 400;
		line-height: 1.05;
		letter-spacing: -0.025em;
		margin: 0;
	}

	.project-tagline {
		font-size: var(--step-1);
		font-style: italic;
		line-height: 1.4;
		margin: 0.6rem 0 0;
		max-width: 48ch;
	}

	.project-metrics {
		margin: 1.25rem 0 0;
		white-space: pre-wrap;
	}

	.project-desc {
		max-width: var(--measure);
		margin: 1.25rem 0 0;
	}

	.pipeline {
		margin: 1.5rem 0 0;
		padding: 0.85rem 1rem;
		border: 1px solid var(--rule-soft);
		max-width: var(--measure);
	}

	.pipeline code {
		display: block;
		margin-top: 0.35rem;
		font-family: var(--font-mono);
		font-size: var(--step--1);
		line-height: 1.6;
		overflow-wrap: anywhere;
	}

	.highlights {
		list-style: none;
		margin: 1.5rem 0 0;
		padding: 0;
		max-width: var(--measure);
	}

	.highlights li {
		position: relative;
		padding-left: 1.5rem;
		margin-top: 0.5rem;
		line-height: 1.55;
	}

	.highlights li::before {
		content: '–';
		position: absolute;
		left: 0;
		color: var(--muted);
	}

	.stack {
		margin-top: 1.75rem;
		text-transform: none;
		letter-spacing: 0.02em;
	}

	.closing {
		margin: 0;
		padding-top: 1.5rem;
		border-top: 1px solid var(--rule);
		font-size: var(--step-1);
		font-style: italic;
	}
</style>
