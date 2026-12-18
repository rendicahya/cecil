<script lang="ts">
	import { namesStore, MAX_NAMES, MAX_NAME_LENGTH } from '$lib/stores/names.svelte';
	import { t } from '$lib/i18n';
	import UsersRound from '@lucide/svelte/icons/users-round';
	import Plus from '@lucide/svelte/icons/plus';
	import X from '@lucide/svelte/icons/x';

	let dialog: HTMLDialogElement;
	let input = $state('');
	const full = $derived(namesStore.list.length >= MAX_NAMES);

	function open() {
		dialog.showModal();
	}

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (namesStore.add(input)) input = '';
	}

	/** A click on the backdrop lands on the dialog element itself. */
	function onDialogClick(event: MouseEvent) {
		if (event.target === dialog) dialog.close();
	}
</script>

<button
	type="button"
	onclick={open}
	class="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-stone-700 shadow-sm backdrop-blur transition hover:bg-white active:scale-95 dark:border-white/10 dark:bg-white/10 dark:text-stone-100 dark:hover:bg-white/20"
	aria-label={t('namesButton')}
	title={t('namesButton')}
>
	<UsersRound class="h-5 w-5" />
	{#if namesStore.list.length > 0}
		<span
			class="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[11px] font-bold text-stone-900"
		>
			{namesStore.list.length}
		</span>
	{/if}
</button>

<dialog
	bind:this={dialog}
	onclick={onDialogClick}
	class="m-auto w-[min(92vw,420px)] rounded-[28px] border border-black/5 bg-[#FFF8EC] p-0 text-stone-800 shadow-2xl backdrop:bg-black/40 dark:border-white/10 dark:bg-[#2b2536] dark:text-stone-100"
	aria-labelledby="names-title"
>
	<div class="p-5 sm:p-6">
		<div class="mb-2 flex items-center gap-2">
			<UsersRound class="h-5 w-5 opacity-70" />
			<h2 id="names-title" class="flex-1 font-display text-lg font-extrabold">
				{t('namesTitle')}
			</h2>
			<button
				type="button"
				onclick={() => dialog.close()}
				class="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/5 active:scale-95 dark:hover:bg-white/10"
				aria-label={t('close')}
				title={t('close')}
			>
				<X class="h-4 w-4" />
			</button>
		</div>
		<p class="mb-4 text-sm text-stone-500 dark:text-stone-400">{t('namesHint')}</p>

		<form onsubmit={submit} class="mb-4 flex gap-2">
			<input
				bind:value={input}
				maxlength={MAX_NAME_LENGTH}
				disabled={full}
				placeholder={full ? t('namesFull') : t('namesPlaceholder')}
				aria-label={t('namesPlaceholder')}
				class="min-w-0 flex-1 rounded-full border border-black/10 bg-white px-4 py-2 text-base outline-none focus:ring-2 focus:ring-amber-300 disabled:opacity-60 dark:border-white/10 dark:bg-white/10"
			/>
			<button
				type="submit"
				disabled={full || input.trim() === ''}
				class="flex items-center gap-1 rounded-full bg-amber-300 px-4 py-2 font-display text-sm font-bold text-stone-900 transition hover:bg-amber-400 active:scale-95 disabled:opacity-50"
			>
				<Plus class="h-4 w-4" strokeWidth={2.5} />
				{t('namesAdd')}
			</button>
		</form>

		{#if namesStore.list.length === 0}
			<p class="text-sm italic opacity-60">{t('namesEmpty')}</p>
		{:else}
			<ul class="flex flex-wrap gap-2">
				{#each namesStore.list as name (name)}
					<li
						class="flex items-center gap-1 rounded-full bg-amber-200/70 py-1 pr-1 pl-3 font-display text-sm font-bold dark:bg-amber-300/20"
					>
						{name}
						<button
							type="button"
							onclick={() => namesStore.remove(name)}
							class="flex h-6 w-6 items-center justify-center rounded-full transition hover:bg-black/10 dark:hover:bg-white/15"
							aria-label="{t('namesRemove')} {name}"
							title="{t('namesRemove')} {name}"
						>
							<X class="h-3.5 w-3.5" />
						</button>
					</li>
				{/each}
			</ul>
			<label class="mt-4 flex cursor-pointer items-start gap-2.5 text-sm">
				<input
					type="checkbox"
					checked={namesStore.mixBuiltIn}
					onchange={(e) => namesStore.setMixBuiltIn(e.currentTarget.checked)}
					class="mt-0.5 h-4 w-4 shrink-0 accent-amber-500"
				/>
				<span>{t('namesMix')}</span>
			</label>
		{/if}
	</div>
</dialog>
