import type { Difficulty, Language, StoryFact, StoryFactKey, StoryQuestion } from '../types';
import { createId, shuffle } from '../utils/random';

type QuestionBuilder = (get: (key: StoryFactKey) => string | undefined) => string;

/**
 * One question phrasing per fact type per language. Each builder only uses
 * facts that are guaranteed to exist when that key is present, so every
 * question it produces is answerable purely from information that appeared
 * in the story.
 */
const QUESTION_BUILDERS: Record<Language, Record<StoryFactKey, QuestionBuilder>> = {
	id: {
		character: () => 'Siapa nama anak dalam cerita ini?',
		companion: (get) => `Siapa yang bersama ${get('character')} dalam cerita ini?`,
		destination: (get) => `Ke mana ${get('character')} pergi?`,
		transport: (get) => `${get('character')} pergi menggunakan apa?`,
		item: (get) => `Apa yang dibawa ${get('character')}?`,
		activity: (get) => `Apa yang dilakukan ${get('character')} di sana?`,
		reason: (get) => `Mengapa ${get('character')} pergi ke ${get('destination') ?? 'sana'}?`,
		time: (get) => `Kapan ${get('character')} pergi?`
	},
	en: {
		character: () => 'What is the name of the child in this story?',
		companion: (get) => `Who was with ${get('character')} in this story?`,
		destination: (get) => `Where did ${get('character')} go?`,
		transport: (get) => `What did ${get('character')} travel by?`,
		item: (get) => `What did ${get('character')} bring?`,
		activity: (get) => `What did ${get('character')} do there?`,
		reason: (get) => `Why did ${get('character')} go to ${get('destination') ?? 'there'}?`,
		time: (get) => `When did ${get('character')} go?`
	}
};

/** More facts get asked about as difficulty rises, on top of the ones a story actually has. */
const MAX_QUESTIONS_BY_DIFFICULTY: Record<Difficulty, number> = {
	easy: 2,
	medium: 4,
	hard: 6
};

/**
 * Builds questions strictly from the facts that actually appear in a
 * generated story. No fact, no question — the question set changes with
 * whatever the story happened to mention.
 */
export function generateQuestions(
	facts: StoryFact[],
	difficulty: Difficulty = 'medium',
	language: Language = 'id'
): StoryQuestion[] {
	const maxQuestions = MAX_QUESTIONS_BY_DIFFICULTY[difficulty];
	const builders = QUESTION_BUILDERS[language];
	const valueByKey = new Map(facts.map((f) => [f.key, f.value]));
	const get = (key: StoryFactKey) => valueByKey.get(key);

	const characterFact = facts.find((f) => f.key === 'character');
	const otherKeys = shuffle(facts.filter((f) => f.key !== 'character').map((f) => f.key));

	const chosenKeys: StoryFactKey[] = characterFact ? ['character'] : [];
	for (const key of otherKeys) {
		if (chosenKeys.length >= maxQuestions) break;
		chosenKeys.push(key);
	}

	const emojiByKey = new Map(facts.map((f) => [f.key, f.emoji]));

	return chosenKeys.map((key) => ({
		id: createId(),
		text: builders[key](get),
		answer: formatAnswer(key, valueByKey.get(key) ?? '', language),
		emoji: emojiByKey.get(key)
	}));
}

/** "Why" answers read better as a full phrase ("To …" / "Untuk …"). */
const REASON_PREFIX: Record<Language, string> = { id: 'untuk ', en: 'to ' };

function formatAnswer(key: StoryFactKey, value: string, language: Language): string {
	const phrase = key === 'reason' ? REASON_PREFIX[language] + value : value;
	return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}
