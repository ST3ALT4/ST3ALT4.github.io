<script lang="ts">
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';
</script>

<svelte:head>
	<title>About & Skills — {profile.name}</title>
	<meta
		name="description"
		content="Education, technical competencies, NVIDIA DLI certifications, and systems programming interests."
	/>
</svelte:head>

<div class="about-page">
	<!-- Page Header -->
	<header class="page-header">
		<h1 class="page-title">About</h1>
		<p class="page-subtitle">
			Background, technical competencies, NVIDIA credentials, and core interests.
		</p>
	</header>

	<!-- Bio Overview -->
	<section class="bio-card">
		<h2 class="bio-name">{profile.name}</h2>
		<p class="bio-headline">{profile.headline}</p>
		<p class="bio-text">{profile.bio}</p>
		<div class="bio-links">
			<a href={profile.links.github} target="_blank" rel="noopener noreferrer" class="bio-link">
				GitHub: ST3ALT4
			</a>
			<span class="bio-link-sep">·</span>
			<a href={profile.links.email} class="bio-link"> Contact Email </a>
		</div>
	</section>

	<!-- Education Section -->
	<section class="section">
		<div class="section-header">
			<div class="section-icon">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
					<path d="M6 12v5c3 3 9 3 12 0v-5"></path>
				</svg>
			</div>
			<div>
				<h2 class="section-title">Education</h2>
				<p class="section-desc">Academic background and engineering foundation</p>
			</div>
		</div>

		<div class="education-card">
			<div class="education-meta">
				<h3 class="education-school">{profile.education.institution}</h3>
				<span class="education-timeline">{profile.education.timeline}</span>
			</div>
			<p class="education-degree">{profile.education.degree}</p>
		</div>
	</section>

	<!-- Technical Skills Section -->
	<section class="section">
		<div class="section-header">
			<div class="section-icon">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<polyline points="16 18 22 12 16 6"></polyline>
					<polyline points="8 6 2 12 8 18"></polyline>
				</svg>
			</div>
			<div>
				<h2 class="section-title">What I Know</h2>
				<p class="section-desc">Technical disciplines, runtime tooling, and frameworks</p>
			</div>
		</div>

		<div class="skills-grid">
			{#each profile.skills as skillGroup (skillGroup.area)}
				<div class="skill-card">
					<h3 class="skill-card-title">{skillGroup.area}</h3>
					<div class="tech-tags">
						{#each skillGroup.technologies as tech (tech)}
							<span class="tech-tag">{tech}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Certifications Section -->
	<section class="section">
		<div class="section-header">
			<div class="section-icon">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<circle cx="12" cy="8" r="7"></circle>
					<polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
				</svg>
			</div>
			<div>
				<h2 class="section-title">Certifications</h2>
				<p class="section-desc">Accredited deep learning & parallel computing credentials</p>
			</div>
		</div>

		<div class="certs-grid">
			{#each profile.certifications as cert (cert.title)}
				<div class="cert-card">
					<div class="cert-issuer">{cert.issuer}</div>
					<h3 class="cert-title">{cert.title}</h3>
					<p class="cert-desc">{cert.description}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Interests Section -->
	<section class="section">
		<div class="section-header">
			<div class="section-icon">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<polygon
						points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
					></polygon>
				</svg>
			</div>
			<div>
				<h2 class="section-title">Interests</h2>
				<p class="section-desc">Key domains of ongoing research and curiosity</p>
			</div>
		</div>

		<div class="interests-pills">
			{#each profile.interests as interest (interest)}
				<span class="interest-pill">{interest}</span>
			{/each}
		</div>
	</section>

	<!-- Call to Action -->
	<div class="page-cta">
		<p class="cta-text">Interested in my work or looking to collaborate?</p>
		<div class="cta-actions">
			<a href={ROUTES.projects} class="btn btn-primary">View Featured Projects</a>
			<a href={ROUTES.blog} class="btn btn-secondary">Read Writing</a>
		</div>
	</div>
</div>

<style>
	.about-page {
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		padding: 3rem 1.5rem 5rem;
		display: flex;
		flex-direction: column;
		gap: 3.5rem;
	}

	@media (min-width: 768px) {
		.about-page {
			padding: 4rem 2.5rem 6rem;
			gap: 4.5rem;
		}
	}

	@media (min-width: 1280px) {
		.about-page {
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
	}

	/* Bio Card */
	.bio-card {
		padding: 1.75rem;
		border-radius: 8px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.bio-name {
		font-family: var(--font-mono);
		font-size: 1.35rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0;
	}

	.bio-headline {
		font-size: 1rem;
		font-weight: 500;
		color: var(--primary-color);
		margin: 0;
	}

	.bio-text {
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--text-muted);
		margin: 0;
	}

	.bio-links {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}

	.bio-link {
		font-family: var(--font-mono);
		font-size: 0.85rem;
		color: var(--text-muted);
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.bio-link:hover {
		color: var(--primary-color);
		text-decoration: underline;
	}

	.bio-link-sep {
		color: var(--line-color);
	}

	/* Section Common */
	.section {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.section-header {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
	}

	.section-icon {
		width: 38px;
		height: 38px;
		border-radius: 6px;
		background-color: var(--bg-surface);
		border: 1px solid var(--card-border);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--primary-color);
		flex-shrink: 0;
	}

	.section-title {
		font-family: var(--font-mono);
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0 0 0.25rem 0;
	}

	.section-desc {
		font-size: 0.875rem;
		color: var(--text-muted);
		margin: 0;
	}

	/* Education Card */
	.education-card {
		padding: 1.5rem;
		border-radius: 8px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.education-meta {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.education-school {
		font-family: var(--font-mono);
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0;
	}

	.education-timeline {
		font-family: var(--font-mono);
		font-size: 0.825rem;
		font-weight: 600;
		color: var(--primary-color);
		background-color: var(--bg-surface);
		padding: 0.2rem 0.6rem;
		border-radius: 4px;
		border: 1px solid var(--card-border);
	}

	.education-degree {
		font-size: 0.95rem;
		color: var(--text-muted);
		margin: 0;
	}

	/* Skills Grid */
	.skills-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 640px) {
		.skills-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.skill-card {
		padding: 1.25rem;
		border-radius: 8px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.skill-card-title {
		font-family: var(--font-mono);
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0;
	}

	.tech-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.tech-tag {
		font-family: var(--font-mono);
		font-size: 0.775rem;
		padding: 0.2rem 0.55rem;
		border-radius: 4px;
		background-color: var(--bg-surface);
		border: 1px solid var(--card-border);
		color: var(--text-muted);
	}

	/* Certifications */
	.certs-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 768px) {
		.certs-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.cert-card {
		padding: 1.35rem;
		border-radius: 8px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.cert-issuer {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--primary-color);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.cert-title {
		font-family: var(--font-mono);
		font-size: 1rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0;
	}

	.cert-desc {
		font-size: 0.875rem;
		line-height: 1.55;
		color: var(--text-muted);
		margin: 0;
	}

	/* Interests */
	.interests-pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.interest-pill {
		font-family: var(--font-mono);
		font-size: 0.85rem;
		font-weight: 500;
		padding: 0.5rem 1rem;
		border-radius: 9999px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		color: var(--text-color);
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
		font-size: 1rem;
		font-weight: 500;
		color: var(--text-color);
		margin: 0;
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
