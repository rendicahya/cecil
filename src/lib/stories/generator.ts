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
 * Generates a brand new short story. Pure function, no external calls.
 * `names` replaces the built-in character names when it isn't empty.
 */
export function generateStory(
	difficulty: Difficulty = 'medium',
	language: Language = 'id',
	names: readonly string[] = []
): GeneratedStory {
	const template = pickStoryTemplate(difficulty, language);
	const story = template(names.length > 0 ? names : CHARACTERS);
	const emoji = EMOJI_BY_LANGUAGE[language];
	return {
		...story,
		facts: story.facts.map((f) => ({
			...f,
			emoji: f.key === 'character' ? CHARACTER_EMOJI : emoji[f.value]
		}))
	};
}
