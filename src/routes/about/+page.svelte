<script lang="ts">
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';

	const pad = (n: number) => String(n).padStart(2, '0');
	const emailAddress = profile.links.email.replace('mailto:', '');
</script>

<svelte:head>
	<title>About — {profile.handle}</title>
	<meta
		name="description"
		content="Education, technical skill matrix, NVIDIA DLI certifications, and systems engineering focus."
	/>
</svelte:head>

<div class="page">
	<header class="page-head">
		<p class="label">About</p>
		<h1 class="page-title">{profile.handle} <span class="handle">({profile.fullName})</span></h1>
		<p class="lede bio">{profile.bio}</p>
		<ul class="contact">
			<li>
				<a href={profile.links.github} target="_blank" rel="noopener noreferrer" class="link">
					GitHub ↗
				</a>
			</li>
			<li><a href={profile.links.email} class="link">{emailAddress}</a></li>
		</ul>
	</header>

	<section class="section split">
		<h2 class="split-aside label">Setup</h2>
		<dl class="split-main rows">
			{#each profile.systemSpecs as spec (spec.key)}
				<div class="row">
					<dt class="label">{spec.key}</dt>
					<dd>{spec.value}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section class="section split">
		<h2 class="split-aside label">Education</h2>
		<div class="split-main">
			<p class="edu-school">{profile.education.institution}</p>
			<p class="edu-degree">{profile.education.degree}</p>
			<p class="label edu-time">{profile.education.timeline}</p>
		</div>
	</section>

	<section class="section split">
		<h2 class="split-aside label">Skills — {profile.skills.length} areas</h2>
		<dl class="split-main rows">
			{#each profile.skills as group (group.area)}
				<div class="row">
					<dt class="skill-area">{group.area}</dt>
					<dd class="mono skill-list">{group.technologies.join(', ')}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section class="section split">
		<h2 class="split-aside label">Credentials</h2>
		<ol class="split-main certs">
			{#each profile.certifications as cert, idx (cert.title)}
				<li class="cert">
					<span class="label">{pad(idx + 1)}</span>
					<div>
						<h3 class="cert-title">{cert.title}</h3>
						<p class="cert-desc">{cert.description}</p>
						<p class="label">{cert.issuer}</p>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section class="section split">
		<h2 class="split-aside label">Focus</h2>
		<p class="split-main interests">
			{#each profile.interests as interest, i (interest)}
				<span>{interest}</span>{#if i < profile.interests.length - 1}<span
						class="slash"
						aria-hidden="true"
					>
						/
					</span>{/if}
			{/each}
		</p>
	</section>

	<p class="closing">
		See what I've built on the <a href={ROUTES.projects} class="link">projects page</a>, or read my
		<a href={ROUTES.blog} class="link">technical notes</a>.
	</p>
</div>

<style>
	.handle {
		font-family: var(--font-mono);
		font-size: 0.28em;
		letter-spacing: 0.06em;
		color: var(--muted);
		vertical-align: middle;
	}

	.bio {
		max-width: 46ch;
	}

	.contact {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.75rem;
		margin: 1.75rem 0 0;
		padding: 0;
		font-family: var(--font-mono);
		font-size: var(--step--1);
	}

	.split-aside.label {
		font-weight: 400;
	}

	/* Key/value rows */
	.rows {
		margin: 0;
	}

	.row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.25rem 2rem;
		padding: 0.85rem 0;
		border-bottom: 1px solid var(--rule-soft);
	}

	.row:first-child {
		padding-top: 0;
	}

	@media (min-width: 640px) {
		.row {
			grid-template-columns: 14rem 1fr;
			align-items: baseline;
		}
	}

	.row dd {
		margin: 0;
	}

	.skill-area {
		font-size: var(--step-1);
		font-style: italic;
	}

	.skill-list {
		line-height: 1.7;
	}

	/* Education */
	.edu-school {
		font-size: var(--step-3);
		line-height: 1.08;
		letter-spacing: -0.025em;
		margin: 0;
		max-width: 22ch;
	}

	.edu-degree {
		font-style: italic;
		font-size: var(--step-1);
		margin: 0.75rem 0 0.5rem;
	}

	/* Certs */
	.certs {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.cert {
		display: grid;
		grid-template-columns: 2.5rem 1fr;
		gap: 1rem;
		padding: 1.25rem 0;
		border-bottom: 1px solid var(--rule-soft);
	}

	.cert:first-child {
		padding-top: 0;
	}

	.cert .label:first-child {
		padding-top: 0.4rem;
	}

	.cert-title {
		font-size: var(--step-1);
		font-weight: 500;
		letter-spacing: -0.01em;
		margin: 0;
	}

	.cert-desc {
		color: var(--muted);
		margin: 0.35rem 0 0.5rem;
		max-width: 56ch;
	}

	/* Interests */
	.interests {
		font-size: var(--step-2);
		line-height: 1.35;
		letter-spacing: -0.015em;
		margin: 0;
	}

	.slash {
		margin: 0 0.4em;
		color: var(--muted);
		font-style: italic;
	}

	.closing {
		margin: clamp(4rem, 9vw, 7rem) 0 0;
		padding-top: 1.5rem;
		border-top: 1px solid var(--rule);
		font-size: var(--step-1);
		font-style: italic;
	}
</style>
