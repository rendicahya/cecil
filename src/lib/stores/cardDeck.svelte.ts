import type {
	AnswerKind,
	CardColorName,
	Difficulty,
	Language,
	StoryCardData,
	StoryKind
} from '../types';
import { generateStory } from '../stories/generator';
import { generateQuestions } from '../questions/generator';
import { pickNextColor } from '../palette';
import { createId } from '../utils/random';

/** How many upcoming cards stay pre-generated (buffered) ahead of the current one. */
const BUFFER_AHEAD = 3;

/** Which kinds of cards and questions the parent has switched on. */
export interface DeckKinds {
	stories: readonly StoryKind[];
	answers: readonly AnswerKind[];
}

const ALL_KINDS: DeckKinds = {
	stories: ['story', 'math', 'logic', 'listen'],
	answers: ['open', 'yesno', 'choice']
};

function sameList<T>(a: readonly T[], b: readonly T[]): boolean {
	return a.length === b.length && a.every((v, i) => v === b[i]);
}

function createCard(
	previousColor: CardColorName | null,
	difficulty: Difficulty,
	language: Language,
	names: readonly string[],
	mixBuiltIn: boolean,
	kinds: DeckKinds
): StoryCardData {
	const story = generateStory(difficulty, language, names, mixBuiltIn, kinds.stories);
	return {
		id: createId(),
		color: pickNextColor(previousColor),
		story,
		questions: generateQuestions(story.facts, difficulty, language, story.extras, kinds.answers)
	};
}

/**
 * An unbounded stream of story cards, generated lazily as the parent moves
 * forward. Cards already seen stay in memory so going back is free; nothing
 * is ever pre-generated beyond a small lookahead buffer.
 */
export class CardDeck {
	cards = $state<StoryCardData[]>([]);
	index = $state(0);
	private difficulty: Difficulty;
	private language: Language;
	private names: readonly string[];
	private mixBuiltIn: boolean;
	private kinds: DeckKinds;

	constructor(
		difficulty: Difficulty = 'medium',
		language: Language = 'id',
		names: readonly string[] = [],
		mixBuiltIn = false,
		kinds: DeckKinds = ALL_KINDS
	) {
		this.difficulty = difficulty;
		this.language = language;
		this.names = [...names];
		this.mixBuiltIn = mixBuiltIn;
		this.kinds = { stories: [...kinds.stories], answers: [...kinds.answers] };
		this.fillBuffer();
	}

	/**
	 * New names only affect cards ahead: the one on screen stays put so a
	 * story being read isn't yanked away.
	 */
	setNames(names: readonly string[], mixBuiltIn = false) {
		if (sameList(names, this.names) && mixBuiltIn === this.mixBuiltIn) return;
		this.names = [...names];
		this.mixBuiltIn = mixBuiltIn;
		this.regenerateAhead();
	}

	/** Like names, new kinds only affect the cards ahead of the one on screen. */
	setKinds(kinds: DeckKinds) {
		if (sameList(kinds.stories, this.kinds.stories) && sameList(kinds.answers, this.kinds.answers))
			return;
		this.kinds = { stories: [...kinds.stories], answers: [...kinds.answers] };
		this.regenerateAhead();
	}

	private regenerateAhead() {
		this.cards = this.cards.slice(0, this.index + 1);
		this.fillBuffer();
	}

	/** Changing difficulty reshapes every card ahead, so the buffered ones are discarded. */
	setDifficulty(difficulty: Difficulty) {
		if (difficulty === this.difficulty) return;
		this.difficulty = difficulty;
		this.reset();
	}

	/** Changing language regenerates every card ahead in the new language. */
	setLanguage(language: Language) {
		if (language === this.language) return;
		this.language = language;
		this.reset();
	}

	get current(): StoryCardData | undefined {
		return this.cards[this.index];
	}

	/** Up to two cards peeking behind the current one. */
	get upcoming(): StoryCardData[] {
		return this.cards.slice(this.index + 1, this.index + 3);
	}

	get canGoPrev(): boolean {
		return this.index > 0;
	}

	next() {
		this.index += 1;
		this.fillBuffer();
	}

	prev() {
		if (this.canGoPrev) this.index -= 1;
	}

	private reset() {
		this.cards = [];
		this.index = 0;
		this.fillBuffer();
	}

	private fillBuffer() {
		while (this.cards.length - this.index < BUFFER_AHEAD) {
			const previousColor = this.cards.at(-1)?.color ?? null;
			this.cards.push(
				createCard(
					previousColor,
					this.difficulty,
					this.language,
					this.names,
					this.mixBuiltIn,
					this.kinds
				)
			);
		}
	}
}
