<script lang="ts">
	import { resolve } from '$app/paths';
	import NamesEditor from '$lib/components/NamesEditor.svelte';
	import KindCheckboxes, { type KindOption } from '$lib/components/KindCheckboxes.svelte';
	import { settingsStore } from '$lib/stores/settings.svelte';
	import { t, type TranslationKey } from '$lib/i18n';
	import type { AnswerKind, StoryKind } from '$lib/types';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Settings from '@lucide/svelte/icons/settings';

	const STORY_OPTIONS: KindOption<StoryKind>[] = [
		{ value: 'story', emoji: '📖', label: 'storyKindStory', hint: 'storyKindStoryHint' },
		{ value: 'math', emoji: '➕', label: 'storyKindMath', hint: 'storyKindMathHint' },
		{ value: 'logic', emoji: '🧩', label: 'storyKindLogic', hint: 'storyKindLogicHint' },
		{ value: 'listen', emoji: '👏', label: 'storyKindListen', hint: 'storyKindListenHint' }
	];

	const ANSWER_OPTIONS: KindOption<AnswerKind>[] = [
		{ value: 'open', emoji: '💬', label: 'answerKindOpen', hint: 'answerKindOpenHint' },
		{ value: 'yesno', emoji: '👍', label: 'answerKindYesNo', hint: 'answerKindYesNoHint' },
		{ value: 'choice', emoji: '🔤', label: 'answerKindChoice', hint: 'answerKindChoiceHint' }
	];
</script>

<svelte:head>
	<title>{t('settingsTitle')} · Cecil</title>
</svelte:head>

{#snippet section(id: string, title: TranslationKey, hint: TranslationKey)}
	<h2 {id} class="font-display text-lg font-extrabold">{t(title)}</h2>
	<p class="mt-0.5 mb-3 text-sm text-stone-500 dark:text-stone-400">{t(hint)}</p>
{/snippet}

<div
	class="min-h-dvh overflow-x-hidden bg-gradient-to-b from-[#FFF8EC] to-[#FFEFDC] text-stone-800 dark:from-[#241f2e] dark:to-[#1a1622] dark:text-stone-100"
>
	<div class="mx-auto flex w-full max-w-xl flex-col px-4 py-5 sm:px-6 sm:py-7">
		<header class="mb-6 flex items-center gap-3">
			<a
				href={resolve('/')}
				class="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-stone-700 shadow-sm backdrop-blur transition hover:bg-white active:scale-95 dark:border-white/10 dark:bg-white/10 dark:text-stone-100 dark:hover:bg-white/20"
				aria-label={t('settingsBack')}
				title={t('settingsBack')}
			>
				<ArrowLeft class="h-5 w-5" />
			</a>
			<h1 class="flex items-center gap-2 font-display text-xl font-extrabold sm:text-2xl">
				<Settings class="h-5 w-5 opacity-70" />
				{t('settingsTitle')}
			</h1>
		</header>

		<main class="flex flex-col gap-8 pb-8">
			<section>
				{@render section('story-kinds', 'storyKindsTitle', 'storyKindsHint')}
				<KindCheckboxes
					labelledBy="story-kinds"
					options={STORY_OPTIONS}
					selected={settingsStore.storyKinds}
					toggle={(k, on) => settingsStore.toggleStoryKind(k, on)}
				/>
			</section>

			<section>
				{@render section('answer-kinds', 'answerKindsTitle', 'answerKindsHint')}
				<KindCheckboxes
					labelledBy="answer-kinds"
					options={ANSWER_OPTIONS}
					selected={settingsStore.answerKinds}
					toggle={(k, on) => settingsStore.toggleAnswerKind(k, on)}
				/>
			</section>

			<section>
				{@render section('names', 'namesTitle', 'namesHint')}
				<NamesEditor />
			</section>
		</main>
	</div>
</div>
