import type {
	AnswerKind,
	Difficulty,
	Language,
	QuestionOption,
	StoryFact,
	StoryFactKey,
	StoryExtraQuestion,
	StoryQuestion
} from '../types';
import * as idWords from '../stories/wordbank';
import * as enWords from '../stories/wordbank.en';
import { createId, shuffle } from '../utils/random';

type Get = (key: StoryFactKey) => string | undefined;
type QuestionBuilder = (get: Get) => string;
/** Builds a yes/no question that claims `value` for the fact. */
type YesNoBuilder = (get: Get, value: string) => string;

/**
 * One open question phrasing per fact type per language. Each builder only
 * uses facts that are guaranteed to exist when that key is present, so every
 * question it produces is answerable purely from information that appeared
 * in the story. Multiple-choice questions reuse these with options added.
 */
const QUESTION_BUILDERS: Record<Language, Record<StoryFactKey, QuestionBuilder>> = {
	id: {
		character: () => 'Siapa nama anak dalam cerita ini?',
		companion: (get) => `Siapa yang bersama ${get('character')} dalam cerita ini?`,
		destination: (get) => `Ke mana ${get('character')} pergi?`,
		transport: (get) => `${get('character')} pergi naik apa?`,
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

/**
 * Yes/no phrasings. Time is left out: phrases like "Siang hari yang panas"
 * or "One hot afternoon" don't read well inside a yes/no sentence. English
 * uses "True or false" statements because activities are stored in the past
 * tense ("played soccer"), which can't follow "Did …".
 */
const YES_NO_BUILDERS: Record<Language, Partial<Record<StoryFactKey, YesNoBuilder>>> = {
	id: {
		character: (_get, v) => `Apakah nama anak dalam cerita ini ${v}?`,
		companion: (get, v) => `Apakah ${get('character')} bersama ${v} dalam cerita ini?`,
		destination: (get, v) => `Apakah ${get('character')} pergi ke ${v}?`,
		transport: (get, v) => `Apakah ${get('character')} pergi naik ${v}?`,
		item: (get, v) => `Apakah ${get('character')} membawa ${v}?`,
		activity: (get, v) => `Apakah ${get('character')} ${v} di sana?`,
		reason: (get, v) =>
			`Apakah ${get('character')} pergi ke ${get('destination') ?? 'sana'} untuk ${v}?`
	},
	en: {
		character: (_get, v) => `True or false: the child's name is ${v}.`,
		companion: (get, v) => `True or false: ${get('character')} was with ${v}.`,
		destination: (get, v) => `True or false: ${get('character')} went to ${v}.`,
		transport: (get, v) => `True or false: ${get('character')} traveled by ${v}.`,
		item: (get, v) => `True or false: ${get('character')} brought ${v}.`,
		activity: (get, v) => `True or false: ${get('character')} ${v} there.`,
		reason: (get, v) =>
			`True or false: ${get('character')} went to ${get('destination') ?? 'there'} to ${v}.`
	}
};

const YES_NO_ANSWERS: Record<Language, { yes: string; no: string }> = {
	id: { yes: 'Ya', no: 'Tidak' },
	en: { yes: 'True', no: 'False' }
};

/** Where wrong answers for yes/no and multiple-choice questions come from. */
function wordsFor(language: Language): Record<StoryFactKey, readonly string[]> {
	const w = language === 'id' ? idWords : enWords;
	return {
		character: w.CHARACTERS,
		companion: w.COMPANIONS,
		destination: w.DESTINATIONS,
		transport: w.TRANSPORTS,
		item: w.ITEMS,
		activity: w.ACTIVITIES,
		reason: w.REASONS,
		time: w.TIMES
	};
}

const WORDS: Record<Language, Record<StoryFactKey, readonly string[]>> = {
	id: wordsFor('id'),
	en: wordsFor('en')
};

const EMOJI: Record<Language, Record<string, string>> = { id: idWords.EMOJI, en: enWords.EMOJI };

/** More facts get asked about as difficulty rises, on top of the ones a story actually has. */
const MAX_QUESTIONS_BY_DIFFICULTY: Record<Difficulty, number> = {
	easy: 2,
	medium: 4,
	hard: 6
};

/** Multiple choice takes the most room on the card, so only a few per card. */
const MAX_CHOICE_BY_DIFFICULTY: Record<Difficulty, number> = {
	easy: 1,
	medium: 1,
	hard: 2
};

/** Wrong options shown next to the right one in a multiple-choice question. */
const CHOICE_DISTRACTORS = 2;

/**
 * Picks words of the same kind that can't be mistaken for a right answer:
 * anything the story itself mentions is skipped.
 */
function pickDistractors(
	key: StoryFactKey,
	count: number,
	language: Language,
	storyValues: Set<string>
): string[] {
	const pool = WORDS[language][key].filter((w) => !storyValues.has(w.toLowerCase()));
	return shuffle([...pool]).slice(0, count);
}

/** How often each kind comes up when every kind is possible for a fact. */
const ANSWER_KIND_WEIGHTS: Record<AnswerKind, number> = { choice: 0.3, yesno: 0.35, open: 0.35 };

const ALL_ANSWER_KINDS = Object.keys(ANSWER_KIND_WEIGHTS) as AnswerKind[];

/**
 * The kinds a question about `key` can take, given which kinds are switched
 * on. The main character's name may be a custom one while the other options
 * would all be built-in names, so it is never multiple choice. Time has no
 * yes/no phrasing. Multiple choice takes the most room, so it is capped per
 * card.
 */
function possibleKinds(
	key: StoryFactKey,
	language: Language,
	allowed: readonly AnswerKind[],
	choicesLeft: number
): AnswerKind[] {
	return allowed.filter((kind) => {
		if (kind === 'choice') return key !== 'character' && choicesLeft > 0;
		if (kind === 'yesno') return Boolean(YES_NO_BUILDERS[language][key]);
		return true;
	});
}

function pickKind(kinds: AnswerKind[]): AnswerKind {
	const total = kinds.reduce((sum, k) => sum + ANSWER_KIND_WEIGHTS[k], 0);
	let roll = Math.random() * total;
	for (const kind of kinds) {
		roll -= ANSWER_KIND_WEIGHTS[kind];
		if (roll < 0) return kind;
	}
	return kinds[kinds.length - 1];
}

/**
 * Builds questions strictly from the facts that actually appear in a
 * generated story. No fact, no question — the question set changes with
 * whatever the story happened to mention. Each question is open, yes/no or
 * multiple choice, picked at random among the kinds in `allowed`; a fact
 * that can't be asked in any allowed kind is skipped.
 */
export function generateQuestions(
	facts: StoryFact[],
	difficulty: Difficulty = 'medium',
	language: Language = 'id',
	extras: StoryExtraQuestion[] = [],
	allowed: readonly AnswerKind[] = ALL_ANSWER_KINDS
): StoryQuestion[] {
	const allowedKinds = allowed.length > 0 ? allowed : ALL_ANSWER_KINDS;
	// Ready-made questions (sums, puzzles) are always asked and take slots first.
	const maxQuestions = MAX_QUESTIONS_BY_DIFFICULTY[difficulty] - extras.length;
	const valueByKey = new Map(facts.map((f) => [f.key, f.value]));
	const get = (key: StoryFactKey) => valueByKey.get(key);
	const storyValues = new Set(facts.map((f) => f.value.toLowerCase()));
	const emojiByKey = new Map(facts.map((f) => [f.key, f.emoji]));

	const characterFact = facts.find((f) => f.key === 'character');
	const otherKeys = shuffle(facts.filter((f) => f.key !== 'character').map((f) => f.key));
	const candidateKeys: StoryFactKey[] = characterFact ? ['character', ...otherKeys] : otherKeys;

	// With multiple choice the only kind on, the card holds one more of them
	// in place of the shorter questions it would otherwise have.
	const onlyChoice = allowedKinds.length === 1 && allowedKinds[0] === 'choice';
	let choicesLeft = MAX_CHOICE_BY_DIFFICULTY[difficulty] + (onlyChoice ? 1 : 0);
	const chosen: { key: StoryFactKey; kind: AnswerKind }[] = [];
	for (const key of candidateKeys) {
		if (chosen.length >= maxQuestions) break;
		const kinds = possibleKinds(key, language, allowedKinds, choicesLeft);
		if (kinds.length === 0) continue;
		const kind = pickKind(kinds);
		if (kind === 'choice') choicesLeft--;
		chosen.push({ key, kind });
	}
	const nameAsked = chosen[0]?.key === 'character';

	const questions = chosen.map(({ key, kind }): StoryQuestion => {
		const value = valueByKey.get(key) ?? '';
		const base = { id: createId(), emoji: emojiByKey.get(key) };

		if (kind === 'choice') {
			const distractors = pickDistractors(key, CHOICE_DISTRACTORS, language, storyValues);
			if (distractors.length === CHOICE_DISTRACTORS) {
				const emoji = EMOJI[language];
				const options: QuestionOption[] = shuffle([value, ...distractors]).map((text) => ({
					text,
					emoji: emoji[text]
				}));
				return {
					...base,
					kind,
					text: QUESTION_BUILDERS[language][key](get),
					answer: formatAnswer(key, value, language),
					options
				};
			}
		}

		const yesNo = YES_NO_BUILDERS[language][key];
		if (kind === 'yesno' && yesNo) {
			const [distractor] =
				Math.random() < 0.5 ? [] : pickDistractors(key, 1, language, storyValues);
			const words = YES_NO_ANSWERS[language];
			return {
				...base,
				kind,
				text: yesNo(get, distractor ?? value),
				answer: distractor ? `${words.no}, ${answerPhrase(key, value, language)}` : words.yes
			};
		}

		return {
			...base,
			kind: 'open' as const,
			text: QUESTION_BUILDERS[language][key](get),
			answer: formatAnswer(key, value, language)
		};
	});

	// Right after the name question, while the story's details are still fresh.
	questions.splice(nameAsked ? 1 : 0, 0, ...extras.map((extra) => ({ id: createId(), ...extra })));
	return questions;
}

/** "Why" answers read better as a full phrase ("To …" / "Untuk …"). */
const REASON_PREFIX: Record<Language, string> = { id: 'untuk ', en: 'to ' };

function answerPhrase(key: StoryFactKey, value: string, language: Language): string {
	return key === 'reason' ? REASON_PREFIX[language] + value : value;
}

function formatAnswer(key: StoryFactKey, value: string, language: Language): string {
	const phrase = answerPhrase(key, value, language);
	return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}
