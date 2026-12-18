import { browser } from '$app/environment';
import type { AnswerKind, StoryKind } from '$lib/types';

const STORY_KINDS_KEY = 'cecil-story-kinds';
const ANSWER_KINDS_KEY = 'cecil-question-kinds';

export const STORY_KINDS: readonly StoryKind[] = ['story', 'math', 'logic', 'listen'];
export const ANSWER_KINDS: readonly AnswerKind[] = ['open', 'yesno', 'choice'];

/** Reads a saved list, keeping only known values; anything unusable means "all on". */
function readKinds<T extends string>(key: string, all: readonly T[]): T[] {
	if (!browser) return [...all];
	try {
		const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
		if (!Array.isArray(parsed)) return [...all];
		const kept = all.filter((k) => parsed.includes(k));
		return kept.length > 0 ? kept : [...all];
	} catch {
		return [...all];
	}
}

/**
 * Which kinds of cards and questions show up. At least one of each group
 * always stays on, so the deck can never run dry.
 */
class SettingsStore {
	storyKinds = $state<StoryKind[]>(readKinds(STORY_KINDS_KEY, STORY_KINDS));
	answerKinds = $state<AnswerKind[]>(readKinds(ANSWER_KINDS_KEY, ANSWER_KINDS));

	toggleStoryKind(kind: StoryKind, on: boolean) {
		this.storyKinds = toggled(STORY_KINDS, this.storyKinds, kind, on);
		if (browser) localStorage.setItem(STORY_KINDS_KEY, JSON.stringify(this.storyKinds));
	}

	toggleAnswerKind(kind: AnswerKind, on: boolean) {
		this.answerKinds = toggled(ANSWER_KINDS, this.answerKinds, kind, on);
		if (browser) localStorage.setItem(ANSWER_KINDS_KEY, JSON.stringify(this.answerKinds));
	}
}

/** Keeps the canonical order and refuses to switch off the last one. */
function toggled<T extends string>(all: readonly T[], current: T[], kind: T, on: boolean): T[] {
	const next = all.filter((k) => (k === kind ? on : current.includes(k)));
	return next.length > 0 ? next : current;
}

export const settingsStore = new SettingsStore();
