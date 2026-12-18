import type { Difficulty, GeneratedStory, Language, StoryFact } from '../types';
import { pickOne } from '../utils/random';
import * as idWords from './wordbank';
import * as enWords from './wordbank.en';

/** Things a child can carry and count, with the noun forms each language needs. */
interface Countable {
	one: string;
	many: string;
	emoji: string;
}

const COUNTABLES: Record<Language, Countable[]> = {
	id: [
		{ one: 'apel', many: 'apel', emoji: '🍎' },
		{ one: 'jeruk', many: 'jeruk', emoji: '🍊' },
		{ one: 'pisang', many: 'pisang', emoji: '🍌' },
		{ one: 'kue', many: 'kue', emoji: '🧁' },
		{ one: 'permen', many: 'permen', emoji: '🍬' },
		{ one: 'balon', many: 'balon', emoji: '🎈' },
		{ one: 'pensil', many: 'pensil', emoji: '✏️' },
		{ one: 'buku', many: 'buku', emoji: '📘' },
		{ one: 'bunga', many: 'bunga', emoji: '🌸' },
		{ one: 'telur', many: 'telur', emoji: '🥚' }
	],
	en: [
		{ one: 'apple', many: 'apples', emoji: '🍎' },
		{ one: 'orange', many: 'oranges', emoji: '🍊' },
		{ one: 'banana', many: 'bananas', emoji: '🍌' },
		{ one: 'cupcake', many: 'cupcakes', emoji: '🧁' },
		{ one: 'candy', many: 'candies', emoji: '🍬' },
		{ one: 'balloon', many: 'balloons', emoji: '🎈' },
		{ one: 'pencil', many: 'pencils', emoji: '✏️' },
		{ one: 'book', many: 'books', emoji: '📘' },
		{ one: 'flower', many: 'flowers', emoji: '🌸' },
		{ one: 'egg', many: 'eggs', emoji: '🥚' }
	]
};

/** Only people hand things over: the pets in the companion list are left out. */
const GIVERS: Record<Language, readonly string[]> = {
	id: idWords.COMPANIONS.filter((c) => !/peliharaan|kucing|anjing/.test(c)),
	en: enWords.COMPANIONS.filter((c) => !/pet |cat |dog /.test(c))
};

const DESTINATIONS: Record<Language, readonly string[]> = {
	id: idWords.DESTINATIONS,
	en: enWords.DESTINATIONS
};

const TIMES: Record<Language, readonly string[]> = { id: idWords.TIMES, en: enWords.TIMES };

/** Biggest number that shows up anywhere in a sum, by difficulty. */
const MAX_TOTAL: Record<Difficulty, number> = { easy: 5, medium: 10, hard: 15 };

function randInt(min: number, max: number): number {
	return min + Math.floor(Math.random() * (max - min + 1));
}

function count(n: number, thing: Countable): string {
	return `${n} ${n === 1 ? thing.one : thing.many}`;
}

/** One step of a sum: add or take away `n`, phrased by the template. */
type Step = { sign: 1 | -1; n: number };

/**
 * Picks a start and steps so every running total stays between 1 and `max`:
 * no zero or negative piles, nothing too big to count on fingers.
 */
function planSum(signs: (1 | -1)[], max: number): { start: number; steps: Step[]; result: number } {
	for (;;) {
		const start = randInt(1, max - 1);
		let total = start;
		const steps: Step[] = [];
		for (const sign of signs) {
			const room = sign === 1 ? max - total : total - 1;
			if (room < 1) break;
			const n = randInt(1, Math.min(room, 5));
			total += sign * n;
			steps.push({ sign, n });
		}
		if (steps.length === signs.length) return { start, steps, result: total };
	}
}

function equation(start: number, steps: Step[], result: number): string {
	const parts = steps.map((s) => `${s.sign === 1 ? '+' : '-'} ${s.n}`);
	return `${start} ${parts.join(' ')} = ${result}`;
}

const QUESTION: Record<Language, (character: string, thing: Countable) => string> = {
	id: (c, thing) => `Berapa ${thing.many} yang dimiliki ${c} sekarang?`,
	en: (c, thing) => `How many ${thing.many} does ${c} have now?`
};

/** The sentence for each step, given who gives and what is counted. */
type Phrases = {
	opening: (c: string, n: number, thing: Countable, destination: string) => string;
	receive: (c: string, n: number, thing: Countable, giver: string) => string;
	give: (c: string, n: number, thing: Countable, giver: string) => string;
	/** Second step on hard stories, with nobody new involved. */
	drop: (c: string, n: number, thing: Countable) => string;
	buy: (c: string, n: number, thing: Countable) => string;
};

const PHRASES: Record<Language, Phrases> = {
	id: {
		opening: (c, n, thing, d) => `${c} membawa ${count(n, thing)} ke ${d}.`,
		receive: (c, n, thing, g) => `Di sana, ${g} memberi ${c} ${count(n, thing)} lagi.`,
		give: (c, n, thing, g) => `Di sana, ${c} memberikan ${count(n, thing)} kepada ${g}.`,
		drop: (_c, n, thing) => `Dalam perjalanan pulang, ${count(n, thing)} jatuh.`,
		buy: (c, n, thing) => `Setelah itu, ${c} membeli ${count(n, thing)} lagi.`
	},
	en: {
		opening: (c, n, thing, d) => `${c} brought ${count(n, thing)} to ${d}.`,
		receive: (c, n, thing, g) =>
			`There, ${g} gave ${c} ${n} more ${n === 1 ? thing.one : thing.many}.`,
		give: (c, n, thing, g) => `There, ${c} gave ${count(n, thing)} to ${g}.`,
		drop: (_c, n, thing) => `On the way home, ${c1(n)} ${n === 1 ? thing.one : thing.many} fell.`,
		buy: (c, n, thing) => `After that, ${c} bought ${n} more ${n === 1 ? thing.one : thing.many}.`
	}
};

/** "1 apple fell" reads oddly at the start of a clause; spell out one. */
function c1(n: number): string {
	return n === 1 ? 'one' : String(n);
}

/**
 * A short story with numbers in it, plus a sum about them. Easy and medium
 * have one step (adding or taking away); hard chains two steps. The usual
 * facts are kept so the other questions still work on these stories.
 */
export function generateMathStory(
	difficulty: Difficulty,
	language: Language,
	names: readonly string[]
): GeneratedStory {
	const phrases = PHRASES[language];
	const character = pickOne(names);
	const thing = pickOne(COUNTABLES[language]);
	const giver = pickOne(GIVERS[language]);
	const destination = pickOne(DESTINATIONS[language]);
	const firstSign: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
	const signs: (1 | -1)[] = difficulty === 'hard' ? [firstSign, -firstSign as 1 | -1] : [firstSign];
	const { start, steps, result } = planSum(signs, MAX_TOTAL[difficulty]);

	const sentences = [phrases.opening(character, start, thing, destination)];
	const [first, second] = steps;
	sentences.push(
		first.sign === 1
			? phrases.receive(character, first.n, thing, giver)
			: phrases.give(character, first.n, thing, giver)
	);
	if (second) {
		sentences.push(
			second.sign === 1
				? phrases.buy(character, second.n, thing)
				: phrases.drop(character, second.n, thing)
		);
	}

	const facts: StoryFact[] = [
		{ key: 'character', value: character },
		{ key: 'destination', value: destination },
		{ key: 'companion', value: giver }
	];

	// Medium stories also say when it happened, for one more fact to listen for.
	if (difficulty === 'medium') {
		const time = pickOne(TIMES[language]);
		sentences[0] = `${time}, ${sentences[0]}`;
		facts.push({ key: 'time', value: time });
	}

	return {
		text: sentences.join(' '),
		facts,
		extras: [
			{
				kind: 'math',
				text: QUESTION[language](character, thing),
				answer: `${count(result, thing)} (${equation(start, steps, result)})`,
				emoji: thing.emoji
			}
		]
	};
}
