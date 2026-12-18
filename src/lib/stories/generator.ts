import type { Difficulty, GeneratedStory, Language } from '../types';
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

/** About one card in four is a story with numbers and a sum to work out. */
const MATH_SHARE = 0.25;

/** About one card in five is a small logic puzzle. */
const LOGIC_SHARE = 0.2;

/** About one card in seven is a "clap when you hear …" listening game. */
const LISTEN_SHARE = 0.15;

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
 * `mixBuiltIn`, about half the stories use a built-in name instead.
 */
export function generateStory(
	difficulty: Difficulty = 'medium',
	language: Language = 'id',
	names: readonly string[] = [],
	mixBuiltIn = false
): GeneratedStory {
	const pool = characterPool(names, mixBuiltIn);
	const roll = Math.random();
	const story =
		roll < MATH_SHARE
			? generateMathStory(difficulty, language, pool)
			: roll < MATH_SHARE + LOGIC_SHARE
				? generateLogicStory(difficulty, language, pool)
				: roll < MATH_SHARE + LOGIC_SHARE + LISTEN_SHARE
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
