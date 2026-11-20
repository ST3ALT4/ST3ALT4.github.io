<script lang="ts">
	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { profile } from '$lib/profile';

	let { children } = $props();
</script>

<svelte:head>
	<title>{profile.name} — Systems & Performance Software</title>
	<link rel="icon" href="/favicon.svg" />
	<meta name="description" content={profile.bio} />
</svelte:head>

<div class="site-wrapper">
	<Navbar />
	<main class="main-content">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.site-wrapper {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		background-color: var(--bg-color);
		color: var(--text-color);
	}

	.main-content {
		flex: 1;
		width: 100%;
		display: flex;
		flex-direction: column;
	}
</style>
