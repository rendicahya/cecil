<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { StoryCardData } from '$lib/types';
	import { getPaletteEntry } from '$lib/palette';
	import { t } from '$lib/i18n';
	import { languageStore } from '$lib/stores/language.svelte';
	import { speechStore } from '$lib/stores/speech.svelte';
	import BookOpenText from '@lucide/svelte/icons/book-open-text';
	import CircleHelp from '@lucide/svelte/icons/circle-help';
	import Volume2 from '@lucide/svelte/icons/volume-2';
	import VolumeX from '@lucide/svelte/icons/volume-x';
	import Eye from '@lucide/svelte/icons/eye';
	import X from '@lucide/svelte/icons/x';

	let { card }: { card: StoryCardData } = $props();
	const palette = $derived(getPaletteEntry(card.color));

	function toggleSpeak() {
		if (speechStore.speaking) {
			speechStore.stop();
		} else {
			speechStore.speak(card.story.text, languageStore.current);
		}
	}

	const voiceOptions = $derived(speechStore.voicesFor(languageStore.current));
	const selectedVoiceURI = $derived(
		speechStore.selectedVoiceURI(languageStore.current) ?? voiceOptions[0]?.voiceURI ?? ''
	);

	function onVoiceChange(event: Event) {
		const voiceURI = (event.currentTarget as HTMLSelectElement).value;
		speechStore.setVoice(languageStore.current, voiceURI);
	}

	onDestroy(() => speechStore.stop());

	// Longer stories get a smaller size so they still fit the card; short
	// ones get to be big and inviting.
	const STORY_SIZE_BREAKPOINTS: [number, string][] = [
		[75, 'text-3xl sm:text-4xl'],
		[100, 'text-2xl sm:text-3xl'],
		[125, 'text-xl sm:text-2xl']
	];
	const STORY_SIZE_FALLBACK = 'text-lg sm:text-xl';

	function storySizeClass(text: string): string {
		for (const [maxLength, sizeClass] of STORY_SIZE_BREAKPOINTS) {
			if (text.length <= maxLength) return sizeClass;
		}
		return STORY_SIZE_FALLBACK;
	}

	const storyClass = $derived(storySizeClass(card.story.text));

	// Picture hints for what happens in the story, in story order. The main
	// character is left out: every story has one, so it adds nothing.
	const storyEmoji = $derived([
		...new Set(
			card.story.facts.filter((f) => f.key !== 'character' && f.emoji).map((f) => f.emoji as string)
		)
	]);

	let showAnswers = $state(false);

	/** Keeps a tap on a card control from starting a swipe. */
	function stopSwipe(event: PointerEvent) {
		event.stopPropagation();
	}
</script>

<article
	class="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-black/5 bg-[var(--card-bg)] p-5 text-[var(--card-text)] shadow-[0_20px_45px_-14px_rgba(0,0,0,0.3)] sm:p-7 dark:border-white/10 dark:bg-[var(--card-bg-dark)] dark:text-[var(--card-text-dark)]"
	style="--card-bg: {palette.bg}; --card-bg-dark: {palette.bgDark}; --card-text: {palette.text}; --card-text-dark: {palette.textDark}; --card-accent: {palette.accent}; --card-accent-dark: {palette.accentDark};"
>
	<header class="mb-3 flex shrink-0 items-center gap-2 sm:mb-4">
		<span
			class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--card-accent)]/45 dark:bg-[var(--card-accent-dark)]/45"
		>
			<BookOpenText class="h-4 w-4" strokeWidth={2.25} />
		</span>
		<p class="flex-1 font-display text-xs font-extrabold tracking-[0.2em] uppercase opacity-70">
			{t('brandTagline')}
		</p>
		{#if speechStore.supported}
			<button
				type="button"
				onclick={toggleSpeak}
				onpointerdown={(event) => event.stopPropagation()}
				onpointerup={(event) => event.stopPropagation()}
				class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--card-accent)]/45 transition hover:bg-[var(--card-accent)]/70 active:scale-95 dark:bg-[var(--card-accent-dark)]/45 dark:hover:bg-[var(--card-accent-dark)]/70"
				aria-label={speechStore.speaking ? t('speakStop') : t('speakStart')}
				title={speechStore.speaking ? t('speakStop') : t('speakStart')}
			>
				{#if speechStore.speaking}
					<VolumeX class="h-4 w-4" strokeWidth={2.25} />
				{:else}
					<Volume2 class="h-4 w-4" strokeWidth={2.25} />
				{/if}
			</button>
		{/if}
	</header>

	{#if speechStore.supported && voiceOptions.length > 1}
		<select
			value={selectedVoiceURI}
			onchange={onVoiceChange}
			onpointerdown={(event) => event.stopPropagation()}
			class="mb-3 w-full shrink-0 rounded-full border-none bg-[var(--card-accent)]/30 px-3 py-1.5 font-display text-xs font-semibold opacity-80 outline-none dark:bg-[var(--card-accent-dark)]/30"
			aria-label={t('voiceSelectLabel')}
		>
			{#each voiceOptions as voice (voice.voiceURI)}
				<option value={voice.voiceURI}>{voice.name}</option>
			{/each}
		</select>
	{/if}

	<div class="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 sm:gap-3">
		{#if storyEmoji.length > 0}
			<p class="shrink-0 text-2xl tracking-widest sm:text-3xl" aria-hidden="true">
				{storyEmoji.join(' ')}
			</p>
		{/if}
		<p class="font-display {storyClass} text-center leading-snug font-semibold text-balance">
			{card.story.text}
		</p>
	</div>

	<div class="my-3 h-px w-full shrink-0 bg-[var(--card-text)]/15 sm:my-4"></div>

	<section class="shrink-0">
		<div class="mb-2 flex items-center gap-2">
			<CircleHelp class="h-4 w-4 opacity-70" />
			<p class="flex-1 font-display text-xs font-extrabold tracking-[0.16em] uppercase opacity-70">
				{t('questionsLabel')}
			</p>
			<button
				type="button"
				onclick={() => (showAnswers = true)}
				onpointerdown={stopSwipe}
				onpointerup={stopSwipe}
				class="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--card-accent)]/45 px-3 py-1 font-display text-xs font-bold transition hover:bg-[var(--card-accent)]/70 active:scale-95 dark:bg-[var(--card-accent-dark)]/45 dark:hover:bg-[var(--card-accent-dark)]/70"
			>
				<Eye class="h-3.5 w-3.5" strokeWidth={2.5} />
				{t('answersShow')}
			</button>
		</div>
		<ol class="space-y-1.5">
			{#each card.questions as question, i (question.id)}
				<li class="flex gap-2 text-sm leading-snug sm:text-base">
					<span class="font-display font-bold opacity-60">{i + 1}.</span>
					<span>{question.text}</span>
				</li>
			{/each}
		</ol>
	</section>
	{#if showAnswers}
		<!-- Its own scroll container, so it scrolls on touch even though the card itself swallows touch gestures for swiping. -->
		<div
			class="absolute inset-0 z-10 flex touch-pan-y flex-col overflow-y-auto rounded-[28px] bg-[var(--card-bg)] p-5 sm:p-7 dark:bg-[var(--card-bg-dark)]"
			onpointerdown={stopSwipe}
			onpointerup={stopSwipe}
			role="region"
			aria-label={t('answersTitle')}
		>
			<div class="mb-4 flex shrink-0 items-center gap-2">
				<Eye class="h-4 w-4 opacity-70" />
				<p
					class="flex-1 font-display text-xs font-extrabold tracking-[0.16em] uppercase opacity-70"
				>
					{t('answersTitle')}
				</p>
				<button
					type="button"
					onclick={() => (showAnswers = false)}
					class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--card-accent)]/45 transition hover:bg-[var(--card-accent)]/70 active:scale-95 dark:bg-[var(--card-accent-dark)]/45 dark:hover:bg-[var(--card-accent-dark)]/70"
					aria-label={t('answersHide')}
					title={t('answersHide')}
				>
					<X class="h-4 w-4" strokeWidth={2.25} />
				</button>
			</div>
			<ol class="space-y-3">
				{#each card.questions as question, i (question.id)}
					<li class="flex gap-2 leading-snug">
						<span class="font-display font-bold opacity-60">{i + 1}.</span>
						<div class="min-w-0">
							<p class="text-sm opacity-75">{question.text}</p>
							<p class="mt-0.5 font-display text-lg font-bold sm:text-xl">
								{#if question.emoji}<span aria-hidden="true">{question.emoji}</span>{/if}
								{question.answer}
							</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	{/if}
</article>
