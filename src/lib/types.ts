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

/**
 * A question that comes ready-made with its story, because its phrasing and
 * answer depend on how the story was put together (a sum, a logic puzzle).
 */
export interface StoryExtraQuestion {
	kind: 'math' | 'logic' | 'listen';
	text: string;
	/** For sums, the result with its working, e.g. "7 apel (4 + 3 = 7)". */
	answer: string;
	emoji?: string;
}

export interface GeneratedStory {
	text: string;
	facts: StoryFact[];
	/** Questions built by the story itself, asked on top of the fact questions. */
	extras?: StoryExtraQuestion[];
	/** For "clap when you hear …" stories: the word the child listens for. */
	listen?: { word: string; emoji: string };
}

/**
 * open: answered in the child's own words; yesno: ya/tidak; choice: pick one
 * of the options; math: a simple sum about the numbers in the story; logic:
 * a comparison or elimination puzzle; listen: how often a word came up in a
 * "clap when you hear …" story.
 */
export type QuestionKind = 'open' | 'yesno' | 'choice' | 'math' | 'logic' | 'listen';

/** The question kinds asked about a story's facts, which the parent can switch on or off. */
export type AnswerKind = 'open' | 'yesno' | 'choice';

/** story: a plain story; math: with a sum; logic: a small puzzle; listen: "clap when you hear …". */
export type StoryKind = 'story' | 'math' | 'logic' | 'listen';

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
