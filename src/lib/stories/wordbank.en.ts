// Character names are proper nouns and stay the same across languages.
export { CHARACTERS } from './wordbank';

// Each word maps to the emoji shown alongside it on the card. The word lists
// are derived from these maps, so every word is guaranteed to have an emoji.

const DESTINATION_EMOJI: Record<string, string> = {
	"grandma's house": '🏡',
	'the city park': '🌳',
	'the morning market': '🧺',
	'the zoo': '🦁',
	school: '🏫',
	'the beach': '🏖️',
	'the library': '📚',
	"uncle's house": '🏠',
	'the rice field': '🌾',
	'the orchard': '🍊',
	'the lake': '🏞️',
	'the night market': '🎡',
	"aunt's house": '🏘️',
	'the village field': '⚽'
};

const TRANSPORT_EMOJI: Record<string, string> = {
	bicycle: '🚲',
	train: '🚆',
	car: '🚗',
	'small boat': '🛶',
	pedicab: '🛺',
	bus: '🚌',
	motorbike: '🏍️',
	'horse cart': '🐴',
	tricycle: '🛴'
};

const ITEM_EMOJI: Record<string, string> = {
	'a basket of apples': '🍎',
	'a yellow umbrella': '☂️',
	'a picture storybook': '📖',
	'a blue kite': '🪁',
	'a boxed lunch': '🍱',
	'a bunch of sunflowers': '🌻',
	'their favorite doll': '🧸',
	'a straw hat': '👒',
	'a colorful pencil case': '✏️',
	'a bag of candy': '🍬'
};

const COMPANION_EMOJI: Record<string, string> = {
	'their cat named Milo': '🐱',
	'their little sibling': '👶',
	'their dog named Coklat': '🐶',
	'their best friend': '🤝',
	'their grandfather': '👴',
	'their pet bird named Kiki': '🐦',
	'their older sibling': '🧑',
	'their classmate': '🎒'
};

const ACTIVITY_EMOJI: Record<string, string> = {
	'planted flowers in the garden': '🌷',
	'read a book together': '📚',
	'looked for seashells at the beach': '🐚',
	'flew a kite': '🪁',
	'helped harvest the rice': '🌾',
	'watched a puppet show': '🎭',
	'fed the pigeons': '🕊️',
	'baked a cake together': '🎂',
	'watered the plants': '🪴',
	'played on the swings': '🛝'
};

const REASON_EMOJI: Record<string, string> = {
	"celebrate grandma's birthday": '🎉',
	'help harvest the garden': '🥕',
	'deliver lunch to dad': '🍱',
	'find a gift for mom': '🎁',
	'watch an art performance': '🎨',
	'enjoy the school holiday': '☀️',
	'visit grandpa who was sick': '🤒',
	'join the village event': '🎊'
};

const TIME_EMOJI: Record<string, string> = {
	'One sunny morning': '🌤️',
	'One cool evening': '🍃',
	'After the rain stopped': '🌈',
	'As the sun began to set': '🌇',
	'On Sunday': '📅',
	'When the holidays came': '🧳'
};

export const DESTINATIONS = Object.keys(DESTINATION_EMOJI);
export const TRANSPORTS = Object.keys(TRANSPORT_EMOJI);
export const ITEMS = Object.keys(ITEM_EMOJI);
export const COMPANIONS = Object.keys(COMPANION_EMOJI);
export const ACTIVITIES = Object.keys(ACTIVITY_EMOJI);
export const REASONS = Object.keys(REASON_EMOJI);
export const TIMES = Object.keys(TIME_EMOJI);

export const EMOJI: Record<string, string> = {
	...DESTINATION_EMOJI,
	...TRANSPORT_EMOJI,
	...ITEM_EMOJI,
	...COMPANION_EMOJI,
	...ACTIVITY_EMOJI,
	...REASON_EMOJI,
	...TIME_EMOJI
};
