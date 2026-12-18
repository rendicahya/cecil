import type { Difficulty, GeneratedStory, Language, StoryExtraQuestion } from '../types';
import { pickOne, shuffle } from '../utils/random';
import { CHARACTERS } from './wordbank';

/**
 * A comparison like "taller than", in both directions, so a story can say
 * "A is taller than B" or "B is shorter than A" and ask about either end.
 */
interface Trait {
	/** "A {more} B": A is the higher one. */
	more: string;
	/** "A {less} B": A is the lower one. */
	less: string;
	askMore: string;
	askLess: string;
	askMost: string;
	askLeast: string;
	emoji: string;
}

const TRAITS: Record<Language, Trait[]> = {
	id: [
		{
			more: 'lebih tinggi daripada',
			less: 'lebih pendek daripada',
			askMore: 'Siapa yang lebih tinggi?',
			askLess: 'Siapa yang lebih pendek?',
			askMost: 'Siapa yang paling tinggi?',
			askLeast: 'Siapa yang paling pendek?',
			emoji: '📏'
		},
		{
			more: 'lebih tua daripada',
			less: 'lebih muda daripada',
			askMore: 'Siapa yang lebih tua?',
			askLess: 'Siapa yang lebih muda?',
			askMost: 'Siapa yang paling tua?',
			askLeast: 'Siapa yang paling muda?',
			emoji: '🎂'
		},
		{
			more: 'berlari lebih cepat daripada',
			less: 'berlari lebih lambat daripada',
			askMore: 'Siapa yang berlari lebih cepat?',
			askLess: 'Siapa yang berlari lebih lambat?',
			askMost: 'Siapa yang berlari paling cepat?',
			askLeast: 'Siapa yang berlari paling lambat?',
			emoji: '🏃'
		},
		{
			more: 'bangun lebih pagi daripada',
			less: 'bangun lebih siang daripada',
			askMore: 'Siapa yang bangun lebih pagi?',
			askLess: 'Siapa yang bangun lebih siang?',
			askMost: 'Siapa yang bangun paling pagi?',
			askLeast: 'Siapa yang bangun paling siang?',
			emoji: '⏰'
		}
	],
	en: [
		{
			more: 'is taller than',
			less: 'is shorter than',
			askMore: 'Who is taller?',
			askLess: 'Who is shorter?',
			askMost: 'Who is the tallest?',
			askLeast: 'Who is the shortest?',
			emoji: '📏'
		},
		{
			more: 'is older than',
			less: 'is younger than',
			askMore: 'Who is older?',
			askLess: 'Who is younger?',
			askMost: 'Who is the oldest?',
			askLeast: 'Who is the youngest?',
			emoji: '🎂'
		},
		{
			more: 'runs faster than',
			less: 'runs slower than',
			askMore: 'Who runs faster?',
			askLess: 'Who runs slower?',
			askMost: 'Who runs the fastest?',
			askLeast: 'Who runs the slowest?',
			emoji: '🏃'
		},
		{
			more: 'wakes up earlier than',
			less: 'wakes up later than',
			askMore: 'Who wakes up earlier?',
			askLess: 'Who wakes up later?',
			askMost: 'Who wakes up the earliest?',
			askLeast: 'Who wakes up the latest?',
			emoji: '⏰'
		}
	]
};

/** A set of three things handed out one per child, for elimination puzzles. */
interface Group {
	/** "Rani, Budi, dan Sari masing-masing membawa satu buah: …" */
	intro: (people: string, things: string) => string;
	has: (name: string, thing: string) => string;
	hasNot: (name: string, thing: string) => string;
	ask: (name: string) => string;
	/** How a thing reads in the answer. */
	answer: (thing: string) => string;
	things: Record<string, string>;
}

const GROUPS: Record<Language, Group[]> = {
	id: [
		{
			intro: (p, t) => `${p} masing-masing membawa satu buah: ${t}.`,
			has: (n, t) => `${n} membawa ${t}.`,
			hasNot: (n, t) => `${n} tidak membawa ${t}.`,
			ask: (n) => `Buah apa yang dibawa ${n}?`,
			answer: (t) => t.charAt(0).toUpperCase() + t.slice(1),
			things: { apel: '🍎', jeruk: '🍊', pisang: '🍌', mangga: '🥭', semangka: '🍉', anggur: '🍇' }
		},
		{
			intro: (p, t) => `${p} masing-masing memelihara satu hewan: ${t}.`,
			has: (n, t) => `${n} memelihara ${t}.`,
			hasNot: (n, t) => `${n} tidak memelihara ${t}.`,
			ask: (n) => `Hewan apa yang dipelihara ${n}?`,
			answer: (t) => t.charAt(0).toUpperCase() + t.slice(1),
			things: {
				kucing: '🐱',
				anjing: '🐶',
				kelinci: '🐰',
				burung: '🐦',
				ikan: '🐟',
				'kura-kura': '🐢'
			}
		},
		{
			intro: (p, t) => `${p} masing-masing memakai baju dengan warna berbeda: ${t}.`,
			has: (n, t) => `${n} memakai baju ${t}.`,
			hasNot: (n, t) => `${n} tidak memakai baju ${t}.`,
			ask: (n) => `Apa warna baju ${n}?`,
			answer: (t) => t.charAt(0).toUpperCase() + t.slice(1),
			things: { merah: '🟥', biru: '🟦', kuning: '🟨', hijau: '🟩', ungu: '🟪', oranye: '🟧' }
		}
	],
	en: [
		{
			intro: (p, t) => `${p} each brought one fruit: ${t}.`,
			has: (n, t) => `${n} brought ${t}.`,
			hasNot: (n, t) => `${n} did not bring ${t}.`,
			ask: (n) => `Which fruit did ${n} bring?`,
			answer: (t) => t.charAt(0).toUpperCase() + t.slice(1),
			things: {
				'an apple': '🍎',
				'an orange': '🍊',
				'a banana': '🍌',
				'a mango': '🥭',
				'a watermelon': '🍉',
				'a pear': '🍐'
			}
		},
		{
			intro: (p, t) => `${p} each have one pet: ${t}.`,
			has: (n, t) => `${n} has ${t}.`,
			hasNot: (n, t) => `${n} does not have ${t}.`,
			ask: (n) => `Which pet does ${n} have?`,
			answer: (t) => t.charAt(0).toUpperCase() + t.slice(1),
			things: {
				'a cat': '🐱',
				'a dog': '🐶',
				'a rabbit': '🐰',
				'a bird': '🐦',
				'a fish': '🐟',
				'a turtle': '🐢'
			}
		},
		{
			intro: (p, t) => `${p} each wore a shirt of a different color: ${t}.`,
			has: (n, t) => `${n} wore the ${t} shirt.`,
			hasNot: (n, t) => `${n} did not wear the ${t} shirt.`,
			ask: (n) => `What color was ${n}'s shirt?`,
			answer: (t) => t.charAt(0).toUpperCase() + t.slice(1),
			things: {
				red: '🟥',
				blue: '🟦',
				yellow: '🟨',
				green: '🟩',
				purple: '🟪',
				orange: '🟧'
			}
		}
	]
};

const AND: Record<Language, string> = { id: 'dan', en: 'and' };

/** "A, B, dan C" / "A, B, and C". */
function list(items: string[], language: Language): string {
	const last = items.at(-1);
	const and = AND[language];
	if (items.length === 2) return `${items[0]} ${and} ${last}`;
	return `${items.slice(0, -1).join(', ')}, ${and} ${last}`;
}

/**
 * Picks `count` different children, the configured names first so the
 * child's own name tends to show up, then built-in names to fill in.
 */
function pickPeople(names: readonly string[], count: number): string[] {
	const seen = new Set<string>();
	const people: string[] = [];
	for (const name of [...shuffle([...names]), ...shuffle([...CHARACTERS])]) {
		const key = name.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		people.push(name);
		if (people.length === count) break;
	}
	return people;
}

/** "A is taller than B", said either way round. */
function compare(higher: string, lower: string, trait: Trait): string {
	return Math.random() < 0.5
		? `${higher} ${trait.more} ${lower}.`
		: `${lower} ${trait.less} ${higher}.`;
}

/**
 * Easy: two children, one comparison, one question. Medium: three children
 * in a chain, asking who is at each end. Hard: the same chain told out of
 * order, so the child has to put it together.
 */
function comparisonStory(
	difficulty: Difficulty,
	language: Language,
	names: readonly string[]
): GeneratedStory {
	const trait = pickOne(TRAITS[language]);
	const logic = (text: string, answer: string): StoryExtraQuestion => ({
		kind: 'logic',
		text,
		answer,
		emoji: trait.emoji
	});

	if (difficulty === 'easy') {
		// The question always uses the opposite word to the story ("shorter" in
		// the story, "who is taller?" in the question), so it can't be answered
		// by just repeating the sentence back.
		const [higher, lower] = pickPeople(names, 2);
		const saidLess = Math.random() < 0.5;
		return {
			text: saidLess ? `${lower} ${trait.less} ${higher}.` : `${higher} ${trait.more} ${lower}.`,
			facts: [],
			extras: [saidLess ? logic(trait.askMore, higher) : logic(trait.askLess, lower)]
		};
	}

	// Ordered from the highest to the lowest.
	const [top, middle, bottom] = pickPeople(names, 3);
	const sentences = [compare(top, middle, trait), compare(middle, bottom, trait)];
	return {
		text: (difficulty === 'hard' ? shuffle(sentences) : sentences).join(' '),
		facts: [],
		extras: shuffle([logic(trait.askMost, top), logic(trait.askLeast, bottom)])
	};
}

/**
 * Three children, three things. One clue says who has what, the other says
 * who doesn't have something; the rest follows by elimination.
 */
function eliminationStory(language: Language, names: readonly string[]): GeneratedStory {
	const group = pickOne(GROUPS[language]);
	const people = pickPeople(names, 3);
	const things = shuffle(Object.keys(group.things)).slice(0, 3);
	// people[i] has things[i]. The clues: people[0] has things[0] outright,
	// people[1] doesn't have things[2], which leaves things[1] for them and
	// things[2] for people[2].
	const clues = [group.has(people[0], things[0]), group.hasNot(people[1], things[2])];
	const logic = (i: number): StoryExtraQuestion => ({
		kind: 'logic',
		text: group.ask(people[i]),
		answer: group.answer(things[i]),
		emoji: group.things[things[i]]
	});
	return {
		text: [
			group.intro(list(shuffle([...people]), language), list(shuffle([...things]), language)),
			...shuffle(clues)
		].join(' '),
		facts: [],
		extras: shuffle([logic(1), logic(2)])
	};
}

/**
 * A short logic puzzle: who is taller, who is the oldest, or which child has
 * which pet. Every answer follows from the story alone. These stories carry
 * no ordinary facts: with two or three children in them, "what is the
 * child's name?" would have no single answer.
 */
export function generateLogicStory(
	difficulty: Difficulty,
	language: Language,
	names: readonly string[]
): GeneratedStory {
	if (difficulty === 'hard' && Math.random() < 0.5) return eliminationStory(language, names);
	return comparisonStory(difficulty, language, names);
}
