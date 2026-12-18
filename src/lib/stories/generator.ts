import type { Difficulty, GeneratedStory, Language } from '../types';
import { pickStoryTemplate } from './templates';
import { CHARACTERS, EMOJI as ID_EMOJI } from './wordbank';
import { EMOJI as EN_EMOJI } from './wordbank.en';

const EMOJI_BY_LANGUAGE: Record<Language, Record<string, string>> = {
	id: ID_EMOJI,
	en: EN_EMOJI
};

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
	const template = pickStoryTemplate(difficulty, language);
	const story = template(characterPool(names, mixBuiltIn));
	const emoji = EMOJI_BY_LANGUAGE[language];
	return {
		...story,
		facts: story.facts.map((f) => ({
			...f,
			emoji: f.key === 'character' ? CHARACTER_EMOJI : emoji[f.value]
		}))
	};
}
