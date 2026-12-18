import type { Difficulty, GeneratedStory, Language, StoryExtraQuestion } from '../types';
import { pickOne, shuffle } from '../utils/random';

/** One word the child listens for, and how it shows on the card. */
interface Word {
	word: string;
	emoji: string;
}

/**
 * A scene with things of one kind in it (animals on a farm, fruit at the
 * market). Every sentence mentions exactly one thing, and nothing else in the
 * story repeats a thing's word, so the count of the target word is exact.
 */
interface Scene {
	/** "hewan" / "animals", for the "which other … were there?" question. */
	kind: string;
	opening: (character: string) => string;
	sentences: ((thing: string, character: string) => string)[];
	words: Word[];
}

/** "a cat" / "an apple". */
function a(word: string): string {
	return /^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`;
}

function capitalize(text: string): string {
	return text.charAt(0).toUpperCase() + text.slice(1);
}

const SCENES: Record<Language, Scene[]> = {
	id: [
		{
			kind: 'hewan',
			opening: (c) => `${c} berjalan-jalan di kebun Kakek.`,
			sentences: [
				(x) => `Ada seekor ${x} di dekat pagar.`,
				(x) => `Seekor ${x} sedang tidur di bawah pohon.`,
				(x) => `Lalu seekor ${x} lewat.`,
				(x, c) => `${c} melambaikan tangan pada seekor ${x}.`,
				(x) => `Ada seekor ${x} yang sedang makan.`,
				(x) => `Tidak jauh dari situ, ada seekor ${x}.`,
				(x) => `Kakek memberi makan seekor ${x}.`,
				(x, c) => `${c} tersenyum melihat seekor ${x}.`,
				(x) => `Seekor ${x} berlari ke kandang.`
			],
			words: [
				{ word: 'kucing', emoji: '🐱' },
				{ word: 'anjing', emoji: '🐶' },
				{ word: 'kelinci', emoji: '🐰' },
				{ word: 'bebek', emoji: '🦆' },
				{ word: 'ayam', emoji: '🐔' },
				{ word: 'kambing', emoji: '🐐' },
				{ word: 'sapi', emoji: '🐄' },
				{ word: 'kuda', emoji: '🐴' },
				{ word: 'burung', emoji: '🐦' }
			]
		},
		{
			kind: 'buah',
			opening: (c) => `${c} pergi ke pasar bersama Ibu.`,
			sentences: [
				(x) => `Di meja pertama ada ${x}.`,
				(x) => `Ibu membeli ${x}.`,
				(x, c) => `${c} memegang ${x} yang segar.`,
				(x, c) => `Penjual memberi ${c} ${x}.`,
				(x) => `Ada ${x} yang besar sekali.`,
				(x, c) => `${c} mencium bau ${x}.`,
				(x) => `Di keranjang ada ${x}.`,
				(x, c) => `Lalu ${c} melihat ${x}.`,
				(x) => `Ibu memilih ${x} yang manis.`
			],
			words: [
				{ word: 'apel', emoji: '🍎' },
				{ word: 'jeruk', emoji: '🍊' },
				{ word: 'pisang', emoji: '🍌' },
				{ word: 'mangga', emoji: '🥭' },
				{ word: 'semangka', emoji: '🍉' },
				{ word: 'anggur', emoji: '🍇' },
				{ word: 'nanas', emoji: '🍍' },
				{ word: 'pir', emoji: '🍐' },
				{ word: 'stroberi', emoji: '🍓' }
			]
		},
		{
			kind: 'kendaraan',
			opening: (c) => `${c} duduk di depan rumah bersama Ayah.`,
			sentences: [
				(x) => `Sebuah ${x} lewat.`,
				(x) => `Lalu datang ${x} berwarna merah.`,
				(x, c) => `${c} melambai pada ${x}.`,
				(x) => `Ada ${x} yang berhenti di ujung jalan.`,
				(x) => `Terdengar suara ${x}.`,
				(x) => `Ayah menunjuk sebuah ${x}.`,
				(x) => `Sebuah ${x} berjalan pelan-pelan.`,
				(x, c) => `${c} melihat ${x} yang besar.`,
				(x) => `Kemudian sebuah ${x} belok ke kiri.`
			],
			words: [
				{ word: 'mobil', emoji: '🚗' },
				{ word: 'bus', emoji: '🚌' },
				{ word: 'sepeda', emoji: '🚲' },
				{ word: 'motor', emoji: '🏍️' },
				{ word: 'truk', emoji: '🚚' },
				{ word: 'taksi', emoji: '🚕' },
				{ word: 'ambulans', emoji: '🚑' }
			]
		}
	],
	en: [
		{
			kind: 'animals',
			opening: (c) => `${c} went for a walk on Grandpa's farm.`,
			sentences: [
				(x) => `There was ${a(x)} by the fence.`,
				(x) => `${capitalize(a(x))} was sleeping under a tree.`,
				(x) => `Then ${a(x)} walked past.`,
				(x, c) => `${c} waved at ${a(x)}.`,
				(x) => `${capitalize(a(x))} was eating its lunch.`,
				(x) => `Not far away, there was ${a(x)}.`,
				(x) => `Grandpa fed ${a(x)}.`,
				(x, c) => `${c} smiled at ${a(x)}.`,
				(x) => `${capitalize(a(x))} ran to the barn.`
			],
			words: [
				{ word: 'cat', emoji: '🐱' },
				{ word: 'dog', emoji: '🐶' },
				{ word: 'rabbit', emoji: '🐰' },
				{ word: 'duck', emoji: '🦆' },
				{ word: 'chicken', emoji: '🐔' },
				{ word: 'goat', emoji: '🐐' },
				{ word: 'cow', emoji: '🐄' },
				{ word: 'horse', emoji: '🐴' },
				{ word: 'bird', emoji: '🐦' }
			]
		},
		{
			kind: 'fruits',
			opening: (c) => `${c} went to the market with Mom.`,
			sentences: [
				(x) => `On the first table there was ${a(x)}.`,
				(x) => `Mom bought ${a(x)}.`,
				(x, c) => `${c} held ${a(x)}.`,
				(x, c) => `The seller gave ${c} ${a(x)}.`,
				(x) => `There was a very big ${x}.`,
				(x, c) => `${c} smelled ${a(x)}.`,
				(x) => `In a basket there was ${a(x)}.`,
				(x, c) => `Then ${c} saw ${a(x)}.`,
				(x) => `Mom picked a ripe ${x}.`
			],
			words: [
				{ word: 'apple', emoji: '🍎' },
				{ word: 'orange', emoji: '🍊' },
				{ word: 'banana', emoji: '🍌' },
				{ word: 'mango', emoji: '🥭' },
				{ word: 'watermelon', emoji: '🍉' },
				{ word: 'pineapple', emoji: '🍍' },
				{ word: 'pear', emoji: '🍐' },
				{ word: 'strawberry', emoji: '🍓' },
				{ word: 'lemon', emoji: '🍋' }
			]
		},
		{
			kind: 'vehicles',
			opening: (c) => `${c} sat in front of the house with Dad.`,
			sentences: [
				(x) => `${capitalize(a(x))} passed by.`,
				(x) => `Then a red ${x} came along.`,
				(x, c) => `${c} waved at ${a(x)}.`,
				(x) => `${capitalize(a(x))} stopped at the end of the road.`,
				(x, c) => `${c} heard ${a(x)}.`,
				(x) => `Dad pointed at ${a(x)}.`,
				(x) => `${capitalize(a(x))} went by slowly.`,
				(x, c) => `${c} saw a big ${x}.`,
				(x) => `Then ${a(x)} turned left.`
			],
			words: [
				{ word: 'car', emoji: '🚗' },
				{ word: 'bus', emoji: '🚌' },
				{ word: 'bike', emoji: '🚲' },
				{ word: 'motorbike', emoji: '🏍️' },
				{ word: 'truck', emoji: '🚚' },
				{ word: 'taxi', emoji: '🚕' },
				{ word: 'ambulance', emoji: '🚑' }
			]
		}
	]
};

/** How often the target word comes up, and how many other words of its kind try to trip the child up. */
const PLAN: Record<Difficulty, { targets: [number, number]; distractors: number }> = {
	easy: { targets: [2, 3], distractors: 1 },
	medium: { targets: [3, 4], distractors: 2 },
	hard: { targets: [4, 5], distractors: 2 }
};

const COUNT_QUESTION: Record<Language, (word: string) => string> = {
	id: (w) => `Berapa kali kata "${w}" terdengar?`,
	en: (w) => `How many times did you hear "${w}"?`
};

const COUNT_ANSWER: Record<Language, (n: number) => string> = {
	id: (n) => `${n} kali`,
	en: (n) => `${n} times`
};

const OTHERS_QUESTION: Record<Language, (word: string, kind: string) => string> = {
	id: (w, k) => `Selain ${w}, ${k} apa lagi yang disebut?`,
	en: (w, k) => `Besides the ${w}, which other ${k} were in the story?`
};

const AND: Record<Language, string> = { id: 'dan', en: 'and' };

function randInt(min: number, max: number): number {
	return min + Math.floor(Math.random() * (max - min + 1));
}

/**
 * "Clap when you hear …": a short scene where one word comes up a few
 * times among others of its kind. The child claps at each one, and the
 * questions ask how many times it came up and, past easy, what else did.
 */
export function generateListenStory(
	difficulty: Difficulty,
	language: Language,
	names: readonly string[]
): GeneratedStory {
	const scene = pickOne(SCENES[language]);
	const character = pickOne(names);
	const plan = PLAN[difficulty];
	const [target, ...distractors] = shuffle(scene.words).slice(0, 1 + plan.distractors);
	const count = randInt(...plan.targets);

	// Each sentence template is used once, so the story doesn't repeat itself.
	const things = shuffle([
		...Array<string>(count).fill(target.word),
		...distractors.map((d) => d.word)
	]);
	const templates = shuffle(scene.sentences);
	const text = [
		scene.opening(character),
		...things.map((thing, i) => templates[i](thing, character))
	].join(' ');

	const extras: StoryExtraQuestion[] = [
		{
			kind: 'listen',
			text: COUNT_QUESTION[language](target.word),
			answer: COUNT_ANSWER[language](count),
			emoji: target.emoji
		}
	];
	if (difficulty !== 'easy') {
		const others = distractors.map((d) => d.word);
		extras.push({
			kind: 'listen',
			text: OTHERS_QUESTION[language](target.word, scene.kind),
			answer: capitalize(`${others.slice(0, -1).join(', ')} ${AND[language]} ${others.at(-1)}`),
			emoji: distractors.map((d) => d.emoji).join('')
		});
	}

	return {
		text,
		facts: [],
		extras,
		listen: { word: target.word, emoji: target.emoji }
	};
}
