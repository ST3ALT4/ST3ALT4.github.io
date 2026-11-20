<script lang="ts">
	import { profile } from '$lib/profile';
	import { ROUTES } from '$lib/routes';
</script>

<svelte:head>
	<title>{profile.name}</title>
	<meta name="description" content={profile.bio} />
</svelte:head>

<div class="home-page">
	<!-- Hero Section -->
	<section class="hero-section">
		<h1 class="hero-title">{profile.name}</h1>

		<p class="hero-headline">
			{profile.headline}
		</p>

		<p class="hero-bio">
			{profile.bio}
		</p>

		<div class="hero-actions">
			<a href={ROUTES.projects} class="btn btn-primary">
				Explore Projects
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
					class="btn-icon"
				>
					<line x1="5" y1="12" x2="19" y2="12"></line>
					<polyline points="12 5 19 12 12 19"></polyline>
				</svg>
			</a>
			<a href={ROUTES.about} class="btn btn-secondary"> About & Skills </a>
			<div class="social-links">
				<a
					href={profile.links.github}
					target="_blank"
					rel="noopener noreferrer"
					class="icon-btn"
					aria-label="GitHub Profile"
					title="GitHub: github.com/ST3ALT4"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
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
				</a>
				<a
					href={profile.links.email}
					class="icon-btn"
					aria-label="Send Email"
					title="Email: anikait.work@gmail.com"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<rect x="2" y="4" width="20" height="16" rx="2"></rect>
						<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
					</svg>
				</a>
			</div>
		</div>
	</section>

	<!-- Section Portals -->
	<section class="portals-section">
		<h2 class="portals-heading">Explore</h2>

		<div class="portals-grid">
			<!-- Projects Portal -->
			<a href={ROUTES.projects} class="portal-card group">
				<div class="portal-card-header">
					<div class="portal-icon-box">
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
							<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
							<polyline points="2 17 12 22 22 17"></polyline>
							<polyline points="2 12 12 17 22 12"></polyline>
						</svg>
					</div>
					<span class="portal-arrow">→</span>
				</div>
				<h3 class="portal-title">Featured Projects</h3>
				<p class="portal-desc">
					LLVM execution tracers, custom CUDA kernels, embedded ESP32 FreeRTOS firmware, and Jetson
					edge AI simulators.
				</p>
				<div class="portal-tags">
					<span class="portal-tag">CRIX</span>
					<span class="portal-tag">ESP32</span>
					<span class="portal-tag">CUDA</span>
					<span class="portal-tag">Jetson Nano</span>
					<span class="portal-tag">dotd</span>
				</div>
			</a>

			<!-- About & Skills Portal -->
			<a href={ROUTES.about} class="portal-card group">
				<div class="portal-card-header">
					<div class="portal-icon-box">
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
							<circle cx="12" cy="12" r="10"></circle>
							<line x1="12" y1="16" x2="12" y2="12"></line>
							<line x1="12" y1="8" x2="12.01" y2="8"></line>
						</svg>
					</div>
					<span class="portal-arrow">→</span>
				</div>
				<h3 class="portal-title">About & Skills</h3>
				<p class="portal-desc">
					Academic education at Thapar Institute, 8 categorized technical skill matrices, NVIDIA DLI
					certifications, and engineering focus.
				</p>
				<div class="portal-tags">
					<span class="portal-tag">Thapar Institute</span>
					<span class="portal-tag">NVIDIA DLI</span>
					<span class="portal-tag">C/C++</span>
					<span class="portal-tag">RTOS</span>
				</div>
			</a>

			<!-- Blog Portal -->
			<a href={ROUTES.blog} class="portal-card group">
				<div class="portal-card-header">
					<div class="portal-icon-box">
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
							<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
							<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
						</svg>
					</div>
					<span class="portal-arrow">→</span>
				</div>
				<h3 class="portal-title">Technical Writing</h3>
				<p class="portal-desc">
					Articles, notes, and research logs on compiler design, low-level optimization, and
					engineering habits.
				</p>
				<div class="portal-tags">
					<span class="portal-tag">Compilers</span>
					<span class="portal-tag">Systems</span>
					<span class="portal-tag">GPU Internals</span>
				</div>
			</a>
		</div>
	</section>
</div>

<style>
	.home-page {
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		padding: 3.5rem 1.5rem 5rem;
		display: flex;
		flex-direction: column;
		gap: 4rem;
	}

	@media (min-width: 768px) {
		.home-page {
			padding: 5rem 2.5rem 6rem;
			gap: 5rem;
		}
	}

	@media (min-width: 1280px) {
		.home-page {
			padding: 5.5rem 3.5rem 7rem;
		}
	}

	/* Hero */
	.hero-section {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
	}

	.hero-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.3rem 0.75rem;
		border-radius: 9999px;
		background-color: var(--badge-bg);
		border: 1px solid var(--badge-border);
		color: var(--badge-text);
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.status-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background-color: #22c55e;
		box-shadow: 0 0 8px rgba(34, 197, 94, 0.4);
	}

	.hero-title {
		font-family: var(--font-mono);
		font-size: clamp(2.5rem, 5.5vw, 4rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		color: var(--text-color);
		line-height: 1.1;
		margin: 0;
	}

	.hero-headline {
		font-size: clamp(1.1rem, 2vw, 1.35rem);
		font-weight: 500;
		color: var(--primary-color);
		line-height: 1.45;
		margin: 0;
		max-width: 48rem;
	}

	.hero-bio {
		font-size: clamp(1rem, 1.6vw, 1.125rem);
		line-height: 1.7;
		color: var(--text-muted);
		margin: 0;
		max-width: 44rem;
	}

	.hero-actions {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: 0.75rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.65rem 1.25rem;
		border-radius: 6px;
		font-size: 0.9rem;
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
		transform: translateY(-1px);
	}

	.btn-secondary {
		background-color: var(--card-bg);
		color: var(--text-color);
		border: 1px solid var(--card-border);
	}

	.btn-secondary:hover {
		background-color: var(--bg-surface);
		border-color: var(--line-color);
		transform: translateY(-1px);
	}

	.btn-icon {
		transition: transform 0.15s ease;
	}

	.btn:hover .btn-icon {
		transform: translateX(2px);
	}

	.social-links {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.icon-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 38px;
		height: 38px;
		border-radius: 6px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		color: var(--text-muted);
		text-decoration: none;
		transition: all 0.15s ease;
	}

	.icon-btn:hover {
		color: var(--text-color);
		background-color: var(--bg-surface);
		border-color: var(--line-color);
		transform: translateY(-1px);
	}

	/* Portals */
	.portals-section {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.portals-heading {
		font-family: var(--font-mono);
		font-size: 0.85rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		margin: 0;
	}

	.portals-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 768px) {
		.portals-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.portal-card {
		display: flex;
		flex-direction: column;
		padding: 1.5rem;
		border-radius: 8px;
		background-color: var(--card-bg);
		border: 1px solid var(--card-border);
		text-decoration: none;
		transition: all 0.2s ease;
	}

	.portal-card:hover {
		border-color: var(--primary-color);
		transform: translateY(-2px);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
	}

	.portal-card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1rem;
	}

	.portal-icon-box {
		width: 38px;
		height: 38px;
		border-radius: 6px;
		background-color: var(--bg-surface);
		border: 1px solid var(--card-border);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--primary-color);
	}

	.portal-arrow {
		font-family: var(--font-mono);
		font-size: 1.15rem;
		color: var(--text-muted);
		transition:
			transform 0.15s ease,
			color 0.15s ease;
	}

	.portal-card:hover .portal-arrow {
		color: var(--primary-color);
		transform: translateX(4px);
	}

	.portal-title {
		font-family: var(--font-mono);
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--text-color);
		margin: 0 0 0.5rem 0;
	}

	.portal-desc {
		font-size: 0.875rem;
		line-height: 1.55;
		color: var(--text-muted);
		margin: 0 0 1.25rem 0;
		flex-grow: 1;
	}

	.portal-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.portal-tag {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		padding: 0.15rem 0.45rem;
		border-radius: 4px;
		background-color: var(--bg-surface);
		border: 1px solid var(--card-border);
		color: var(--text-muted);
	}
</style>
