import type { Difficulty, GeneratedStory, Language, StoryKind } from '../types';
import { generateListenStory } from './listen';
import { generateLogicStory } from './logic';
import { generateMathStory } from './math';
import { pickStoryTemplate } from './templates';
import { CHARACTERS, EMOJI as ID_EMOJI } from './wordbank';
import { EMOJI as EN_EMOJI } from './wordbank.en';

const EMOJI_BY_LANGUAGE: Record<Language, Record<string, string>> = {
	id: ID_EMOJI,
	en: EN_EMOJI
};

/**
 * How often each kind of card comes up with every kind switched on: about
 * one in four has a sum, one in five a logic puzzle, one in seven is a
 * "clap when you hear …" game, the rest are plain stories. Switched-off
 * kinds drop out and the rest share their turns in the same proportions.
 */
const STORY_KIND_WEIGHTS: Record<StoryKind, number> = {
	story: 0.4,
	math: 0.25,
	logic: 0.2,
	listen: 0.15
};

const ALL_STORY_KINDS = Object.keys(STORY_KIND_WEIGHTS) as StoryKind[];

function pickStoryKind(kinds: readonly StoryKind[]): StoryKind {
	const usable = kinds.length > 0 ? kinds : ALL_STORY_KINDS;
	const total = usable.reduce((sum, k) => sum + STORY_KIND_WEIGHTS[k], 0);
	let roll = Math.random() * total;
	for (const kind of usable) {
		roll -= STORY_KIND_WEIGHTS[kind];
		if (roll < 0) return kind;
	}
	return usable[usable.length - 1];
}

/** Shown next to the main character, whose name may be a custom one. */
const CHARACTER_EMOJI = '🧒';

/**
 * Picks which names one story draws from. When mixing, custom and built-in
 * names each get half the stories, so the custom names keep showing up often
 * however long the built-in list is.
 */
function characterPool(names: readonly string[], mixBuiltIn: boolean): readonly string[] {
	if (names.length === 0) return CHARACTERS;
	if (!mixBuiltIn || Math.random() < 0.5) return names;
	const custom = new Set(names.map((n) => n.toLowerCase()));
	const builtIn = CHARACTERS.filter((n) => !custom.has(n.toLowerCase()));
	return builtIn.length > 0 ? builtIn : names;
}

/**
 * Generates a brand new short story. Pure function, no external calls.
 * `names` replaces the built-in character names when it isn't empty. With
 * `mixBuiltIn`, about half the stories use a built-in name instead. Only
 * kinds listed in `kinds` are picked.
 */
export function generateStory(
	difficulty: Difficulty = 'medium',
	language: Language = 'id',
	names: readonly string[] = [],
	mixBuiltIn = false,
	kinds: readonly StoryKind[] = ALL_STORY_KINDS
): GeneratedStory {
	const pool = characterPool(names, mixBuiltIn);
	const kind = pickStoryKind(kinds);
	const story =
		kind === 'math'
			? generateMathStory(difficulty, language, pool)
			: kind === 'logic'
				? generateLogicStory(difficulty, language, pool)
				: kind === 'listen'
					? generateListenStory(difficulty, language, pool)
					: pickStoryTemplate(difficulty, language)(pool);
	const emoji = EMOJI_BY_LANGUAGE[language];
	return {
		...story,
		facts: story.facts.map((f) => ({
			...f,
			emoji: f.key === 'character' ? CHARACTER_EMOJI : emoji[f.value]
		}))
	};
}
