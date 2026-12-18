<script lang="ts" module>
	// Shared by every card, so once answers are shown they stay shown on the
	// next cards too, until hidden again.
	const answers = $state({ visible: false });
</script>

<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { StoryCardData } from '$lib/types';
	import { getPaletteEntry } from '$lib/palette';
	import { t } from '$lib/i18n';
	import { languageStore } from '$lib/stores/language.svelte';
	import { speechStore } from '$lib/stores/speech.svelte';
	import BookOpenText from '@lucide/svelte/icons/book-open-text';
	import Ear from '@lucide/svelte/icons/ear';
	import CircleHelp from '@lucide/svelte/icons/circle-help';
	import Volume2 from '@lucide/svelte/icons/volume-2';
	import VolumeX from '@lucide/svelte/icons/volume-x';
	import Eye from '@lucide/svelte/icons/eye';
	import EyeOff from '@lucide/svelte/icons/eye-off';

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

	// A listening card also shows the word to listen for above the story, so
	// its story gets a size of its own, a step smaller.
	function listenSizeClass(text: string): string {
		return text.length <= 170 ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl';
	}

	const storyClass = $derived(
		card.story.listen ? listenSizeClass(card.story.text) : storySizeClass(card.story.text)
	);

	// Picture hints for what happens in the story, in story order. The main
	// character is left out: every story has one, so it adds nothing.
	const storyEmoji = $derived([
		...new Set(
			card.story.facts.filter((f) => f.key !== 'character' && f.emoji).map((f) => f.emoji as string)
		)
	]);

	const listen = $derived(card.story.listen);

	/**
	 * The story split around each whole-word use of the word to listen for,
	 * so those can be marked once answers are shown.
	 */
	const storyParts = $derived.by(() => {
		if (!listen) return [{ text: card.story.text, hit: false }];
		const pattern = new RegExp(`(?<!\\p{L})(${listen.word})(?!\\p{L})`, 'giu');
		return card.story.text
			.split(pattern)
			.filter((text) => text !== '')
			.map((text) => ({ text, hit: text.toLowerCase() === listen.word.toLowerCase() }));
	});

	/** Keeps a tap on a card control from starting a swipe. */
	function stopSwipe(event: PointerEvent) {
		event.stopPropagation();
	}
</script>

<article
	class="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-black/5 bg-[var(--card-bg)] bg-[linear-gradient(150deg,var(--card-bg)_35%,color-mix(in_srgb,var(--card-accent)_40%,var(--card-bg))_100%)] p-5 text-[var(--card-text)] shadow-[0_20px_45px_-14px_rgba(0,0,0,0.3)] sm:p-7 dark:border-white/10 dark:bg-[var(--card-bg-dark)] dark:bg-[linear-gradient(150deg,var(--card-bg-dark)_35%,color-mix(in_srgb,var(--card-accent-dark)_30%,var(--card-bg-dark))_100%)] dark:text-[var(--card-text-dark)]"
	style="--card-bg: {palette.bg}; --card-bg-dark: {palette.bgDark}; --card-text: {palette.text}; --card-text-dark: {palette.textDark}; --card-accent: {palette.accent}; --card-accent-dark: {palette.accentDark};"
>
	<header class="mb-3 flex shrink-0 items-center gap-2 sm:mb-4">
		<span
			class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--card-accent)]/45 dark:bg-[var(--card-accent-dark)]/45"
		>
			{#if listen}
				<Ear class="h-4 w-4" strokeWidth={2.25} />
			{:else}
				<BookOpenText class="h-4 w-4" strokeWidth={2.25} />
			{/if}
		</span>
		<p class="flex-1 font-display text-xs font-extrabold tracking-[0.2em] uppercase opacity-70">
			{listen ? t('listenLabel') : t('brandTagline')}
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
		{#if listen}
			<p
				class="flex shrink-0 items-center gap-2 rounded-full bg-[var(--card-accent)]/45 px-4 py-1 font-display text-lg font-extrabold sm:text-xl dark:bg-[var(--card-accent-dark)]/45"
			>
				<span aria-hidden="true">👏 {listen.emoji}</span>
				<span class="sr-only">{t('listenPrompt')}</span>
				{listen.word}
			</p>
		{/if}
		{#if storyEmoji.length > 0}
			<p class="shrink-0 text-2xl tracking-widest sm:text-3xl" aria-hidden="true">
				{storyEmoji.join(' ')}
			</p>
		{/if}
		<p class="font-display {storyClass} text-center leading-snug font-semibold text-balance">
			{#each storyParts as part, i (i)}{#if part.hit && answers.visible}<mark
						class="rounded bg-transparent text-inherit underline decoration-[var(--card-text)]/50 decoration-2 underline-offset-4 dark:decoration-[var(--card-text-dark)]/50"
						>{part.text}</mark
					>{:else}{part.text}{/if}{/each}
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
				onclick={() => (answers.visible = !answers.visible)}
				onpointerdown={stopSwipe}
				onpointerup={stopSwipe}
				aria-pressed={answers.visible}
				class="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--card-accent)]/45 px-3 py-1 font-display text-xs font-bold transition hover:bg-[var(--card-accent)]/70 active:scale-95 dark:bg-[var(--card-accent-dark)]/45 dark:hover:bg-[var(--card-accent-dark)]/70"
			>
				{#if answers.visible}
					<EyeOff class="h-3.5 w-3.5" strokeWidth={2.5} />
					{t('answersHide')}
				{:else}
					<Eye class="h-3.5 w-3.5" strokeWidth={2.5} />
					{t('answersShow')}
				{/if}
			</button>
		</div>
		<ol class="space-y-1.5">
			{#each card.questions as question, i (question.id)}
				<li class="flex gap-2 text-sm leading-snug sm:text-base">
					<span class="font-display font-bold opacity-60">{i + 1}.</span>
					<span>
						{question.text}
						{#if question.options}
							<span class="mt-1 flex flex-wrap gap-1">
								{#each question.options as option (option.text)}
									<span
										class="rounded-full bg-[var(--card-accent)]/30 px-2 py-0.5 text-xs font-semibold sm:text-sm dark:bg-[var(--card-accent-dark)]/30"
									>
										{#if option.emoji}<span aria-hidden="true">{option.emoji}</span>{/if}
										{option.text}
									</span>
								{/each}
							</span>
						{/if}
						{#if answers.visible}
							<span class="ml-1">{question.answer}</span>
						{/if}
					</span>
				</li>
			{/each}
		</ol>
	</section>
</article>
