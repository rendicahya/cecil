export type CardColorName = 'cream' | 'peach' | 'yellow' | 'mint' | 'sky' | 'lavender' | 'pink';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type Language = 'id' | 'en';

export type StoryFactKey =
	'character' | 'companion' | 'destination' | 'transport' | 'item' | 'activity' | 'reason' | 'time';

export interface StoryFact {
	key: StoryFactKey;
	/** The fragment of text as it literally appears in the story. */
	value: string;
	/** Picture hint for the fact, shown on the card. */
	emoji?: string;
}

/** A sum about the numbers in a story, phrased by the story's own template. */
export interface StoryMath {
	question: string;
	/** The result with its working, e.g. "7 apel (4 + 3 = 7)". */
	answer: string;
	emoji: string;
}

export interface GeneratedStory {
	text: string;
	facts: StoryFact[];
	/** Only stories with numbers in them have a sum to ask about. */
	math?: StoryMath;
}

/**
 * open: answered in the child's own words; yesno: ya/tidak; choice: pick one
 * of the options; math: a simple sum about the numbers in the story.
 */
export type QuestionKind = 'open' | 'yesno' | 'choice' | 'math';

export interface QuestionOption {
	text: string;
	emoji?: string;
}

export interface StoryQuestion {
	id: string;
	kind: QuestionKind;
	text: string;
	/** Only for multiple-choice questions, already shuffled. */
	options?: QuestionOption[];
	/** The fact from the story that answers this question. */
	answer: string;
	emoji?: string;
}

export interface StoryCardData {
	id: string;
	color: CardColorName;
	story: GeneratedStory;
	questions: StoryQuestion[];
}
