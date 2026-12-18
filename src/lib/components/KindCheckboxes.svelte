<script lang="ts" module>
	import type { TranslationKey } from '$lib/i18n';

	export interface KindOption<T> {
		value: T;
		emoji: string;
		label: TranslationKey;
		hint: TranslationKey;
	}
</script>

<script lang="ts" generics="T extends string">
	import { t } from '$lib/i18n';

	interface Props {
		labelledBy: string;
		options: KindOption<T>[];
		selected: readonly T[];
		toggle: (kind: T, on: boolean) => void;
	}

	let { labelledBy, options, selected, toggle }: Props = $props();
</script>

<div role="group" aria-labelledby={labelledBy} class="flex flex-col gap-2">
	{#each options as option (option.value)}
		{@const checked = selected.includes(option.value)}
		<!-- The last one switched on can't be switched off, so the deck never runs dry. -->
		{@const locked = checked && selected.length === 1}
		<label
			class="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/70 px-4 py-3 transition dark:border-white/10 dark:bg-white/5"
			class:cursor-pointer={!locked}
		>
			<span class="text-2xl" aria-hidden="true">{option.emoji}</span>
			<span class="flex-1">
				<span class="block font-display font-bold">{t(option.label)}</span>
				<span class="block text-sm text-stone-500 dark:text-stone-400">{t(option.hint)}</span>
			</span>
			<input
				type="checkbox"
				{checked}
				disabled={locked}
				onchange={(e) => toggle(option.value, e.currentTarget.checked)}
				class="h-5 w-5 shrink-0 accent-amber-500"
			/>
		</label>
	{/each}
</div>
<p class="mt-2 text-xs text-stone-500 dark:text-stone-400">{t('settingsAtLeastOne')}</p>
