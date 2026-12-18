<script lang="ts">
	import './layout.css';
	import { asset } from '$app/paths';
	import UpdateBanner from '$lib/components/UpdateBanner.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={asset('/icon.svg')} type="image/svg+xml" />
	<link rel="manifest" href={asset('/manifest.webmanifest')} />
	<link rel="apple-touch-icon" href={asset('/apple-touch-icon.png')} />
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<meta name="mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-title" content="Cecil" />
</svelte:head>
{@render children()}
<UpdateBanner />
