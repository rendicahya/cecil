<script lang="ts">
	import { resolve } from '$app/paths';
	import { t } from '$lib/i18n';
	import Settings from '@lucide/svelte/icons/settings';
</script>

<a
	href={resolve('/settings')}
	class="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-stone-700 shadow-sm backdrop-blur transition hover:bg-white active:scale-95 dark:border-white/10 dark:bg-white/10 dark:text-stone-100 dark:hover:bg-white/20"
	aria-label={t('settingsButton')}
	title={t('settingsButton')}
>
	<Settings class="h-5 w-5" />
</a>
