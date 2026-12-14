<script lang="ts">
	import { profile } from '$lib/profile';
	import { projects } from '$lib/projects';
	import { ROUTES } from '$lib/routes';
	import type { BlogPostMeta } from '$lib/types';
	import BlogCard from '$lib/components/BlogCard.svelte';

	interface Props {
		data: { posts: BlogPostMeta[] };
	}

	let { data }: Props = $props();

	let featuredProjects = $derived(projects.filter((p) => p.featured));
	let recentPosts = $derived(data.posts.slice(0, 4));

	const principles = [
		{
			title: 'Constraint as design',
			body: 'Targets like < 25 MiB idle RSS, < 10 ms CLI round-trips, and 30+ FPS on Jetson Nano shape architecture from day one.'
		},
		{
			title: 'Local-first ownership',
			body: 'Unix domain sockets over network listeners, on-device ExecuTorch inference, and reproducible Nix dev shells.'
		},
		{
			title: 'Deterministic boundaries',
			body: 'Non-LLM risk gates, no root/sudo in daemons, explicit pkgs.* references, and hardware-software co-design.'
		}
	];

	const pad = (n: number) => String(n).padStart(2, '0');
</script>

<svelte:head>
	<title>{profile.handle} — Systems, Edge AI & Silicon</title>
	<meta name="description" content={profile.bio} />
</svelte:head>

<div class="page">
	<!-- Hero -->
	<section class="hero" aria-labelledby="hero-title">
		<p class="label">{profile.fullName} — Portfolio & notes</p>
		<h1 id="hero-title" class="display hero-name">{profile.handle}</h1>
		<p class="hero-headline">
			Electronics &amp; computer engineering, working across <em>systems</em>,
			<em>edge AI</em> &amp; <em>silicon</em>.
		</p>

		<div class="split hero-split">
			<dl class="split-aside spec">
				{#each profile.systemSpecs as spec (spec.key)}
					<div class="spec-row">
						<dt class="label">{spec.key}</dt>
						<dd class="mono">{spec.value}</dd>
					</div>
				{/each}
			</dl>

			<div class="split-main">
				<p class="hero-bio">{profile.bio}</p>
				<ul class="hero-links">
					<li>
						<a href={profile.links.github} target="_blank" rel="noopener noreferrer" class="link">
							GitHub ↗
						</a>
					</li>
					<li><a href={profile.links.email} class="link">Email</a></li>
				</ul>
			</div>
		</div>
	</section>

	<!-- Selected work -->
	<section class="section split" aria-labelledby="work-title">
		<header class="split-aside">
			<p class="label">01</p>
			<h2 id="work-title" class="section-title">Selected work</h2>
			<a href={ROUTES.projects} class="label more">All {projects.length} projects →</a>
		</header>

		<ol class="split-main work-list">
			{#each featuredProjects as project, idx (project.slug)}
				<li class="work-item">
					<span class="label work-idx">{pad(idx + 1)}</span>
					<div class="work-body">
						<h3 class="work-name">
							<a href={`${ROUTES.projects}#${project.slug}`}>{project.name}</a>
						</h3>
						<p class="work-tagline">{project.tagline}</p>
						<p class="mono work-stack">{project.stack.join(' · ')}</p>
						<p class="work-links label">
							{#if project.metrics && project.metrics.length > 0}
								<span>{project.metrics[0]}</span>
							{/if}
							{#if project.blogSlug}
								<a href={ROUTES.blogPost(project.blogSlug)}>Write-up →</a>
							{/if}
							{#if project.href}
								<a href={project.href} target="_blank" rel="noopener noreferrer">Source ↗</a>
							{/if}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<!-- Writing -->
	<section class="section" aria-labelledby="writing-title">
		<header class="split">
			<div class="split-aside">
				<p class="label">02</p>
				<h2 id="writing-title" class="section-title">Writing</h2>
			</div>
			<div class="split-main writing-more">
				<a href={ROUTES.blog} class="label more">All {data.posts.length} posts →</a>
			</div>
		</header>
		<div class="writing-list">
			{#each recentPosts as post (post.slug)}
				<BlogCard {...post} />
			{/each}
		</div>
	</section>

	<!-- Principles -->
	<section class="section split" aria-labelledby="principles-title">
		<header class="split-aside">
			<p class="label">03</p>
			<h2 id="principles-title" class="section-title">How I build</h2>
			<a href={ROUTES.about} class="label more">About →</a>
		</header>

		<ol class="split-main principles">
			{#each principles as item, idx (item.title)}
				<li class="principle">
					<span class="label">P–{pad(idx + 1)}</span>
					<h3 class="principle-title">{item.title}</h3>
					<p class="principle-body">{item.body}</p>
				</li>
			{/each}
		</ol>
	</section>
</div>

<style>
	/* Hero */
	.hero-name {
		margin-top: 1.25rem;
		margin-left: -0.04em;
	}

	.hero-headline {
		font-size: var(--step-3);
		line-height: 1.12;
		letter-spacing: -0.02em;
		max-width: 26ch;
		margin: clamp(1.5rem, 4vw, 2.5rem) 0 0;
		text-wrap: balance;
	}

	.hero-headline em {
		font-style: italic;
	}

	.hero-split {
		margin-top: clamp(3rem, 8vw, 5.5rem);
		padding-top: 1.25rem;
		border-top: 1px solid var(--rule);
	}

	.spec {
		margin: 0;
		order: 2;
	}

	@media (min-width: 768px) {
		.spec {
			order: 0;
		}
	}

	.spec-row {
		padding: 0.55rem 0;
		border-bottom: 1px solid var(--rule-soft);
	}

	.spec-row:first-child {
		padding-top: 0;
	}

	.spec-row dd {
		margin: 0.15rem 0 0;
	}

	.hero-bio {
		font-size: var(--step-1);
		line-height: 1.5;
		max-width: 40ch;
		margin: 0;
	}

	.hero-links {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.75rem;
		margin: 1.75rem 0 0;
		padding: 0;
		font-family: var(--font-mono);
		font-size: var(--step--1);
	}

	/* Section heads */
	.section-title {
		font-family: var(--font-serif);
		font-size: var(--step-2);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.1;
		margin: 0.35rem 0 0.75rem;
	}

	.more {
		display: inline-block;
		text-decoration: none;
	}

	.more:hover {
		color: var(--fg);
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	/* Work list */
	.work-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.work-item {
		display: grid;
		grid-template-columns: 2.5rem 1fr;
		gap: 1rem;
		padding: 1.75rem 0;
		border-bottom: 1px solid var(--rule-soft);
	}

	.work-item:first-child {
		padding-top: 0;
	}

	.work-idx {
		padding-top: 0.6rem;
	}

	.work-name {
		font-family: var(--font-serif);
		font-size: var(--step-3);
		font-weight: 400;
		line-height: 1.05;
		letter-spacing: -0.025em;
		margin: 0;
	}

	.work-name a {
		color: var(--fg);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.12em;
		transition: text-decoration-color 0.15s ease;
	}

	.work-name a:hover {
		text-decoration-color: currentColor;
	}

	.work-tagline {
		font-style: italic;
		margin: 0.6rem 0 0;
		max-width: 52ch;
	}

	.work-stack {
		color: var(--muted);
		margin: 0.85rem 0 0;
	}

	.work-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		margin-top: 0.85rem;
	}

	.work-links a {
		color: var(--fg);
		text-decoration: none;
	}

	.work-links a:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	/* Writing */
	.writing-more {
		display: flex;
		align-items: flex-end;
		justify-content: flex-end;
	}

	.writing-list {
		margin-top: 0.5rem;
	}

	/* Principles */
	.principles {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr;
		gap: 2.5rem 2rem;
	}

	@media (min-width: 900px) {
		.principles {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	.principle {
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule-soft);
	}

	.principle-title {
		font-family: var(--font-serif);
		font-size: var(--step-1);
		font-weight: 500;
		letter-spacing: -0.01em;
		margin: 0.5rem 0 0.5rem;
	}

	.principle-body {
		color: var(--muted);
		font-size: 1rem;
		line-height: 1.55;
		margin: 0;
	}
</style>
