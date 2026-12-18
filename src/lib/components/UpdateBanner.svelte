<script lang="ts">
	import { updated } from '$app/state';
	import { t } from '$lib/i18n';
	import RefreshCw from '@lucide/svelte/icons/refresh-cw';

	// `updated.current` flips to true when SvelteKit's version poll (every
	// 10 s, see vite.config.ts) finds a newer deploy than the one running.
	let reloading = $state(false);

	async function reload() {
		reloading = true;
		try {
			// Fetch the new service worker first so the reload runs the new build.
			const registration = await navigator.serviceWorker?.getRegistration();
			await registration?.update();
		} catch {
			// Offline or no service worker: a plain reload still picks up the new page.
		}
		location.reload();
	}
</script>

{#if updated.current}
	<div
		class="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
		role="status"
		aria-live="polite"
	>
		<div
			class="flex items-center gap-3 rounded-full border border-black/10 bg-white/95 py-2 pr-2 pl-5 text-sm font-semibold text-stone-800 shadow-xl backdrop-blur dark:border-white/10 dark:bg-[#2b2536]/95 dark:text-stone-100"
		>
			<span>{t('updateAvailable')}</span>
			<button
				type="button"
				onclick={reload}
				disabled={reloading}
				class="flex items-center gap-1.5 rounded-full bg-amber-300 px-4 py-1.5 font-display font-bold text-stone-900 transition hover:bg-amber-400 active:scale-95 disabled:opacity-60"
			>
				<RefreshCw class="h-4 w-4 {reloading ? 'animate-spin' : ''}" strokeWidth={2.5} />
				{t('updateReload')}
			</button>
		</div>
	</div>
{/if}
