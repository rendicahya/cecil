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
	'the village field': '⚽',
	"cousin's house": '🏠',
	'the bakery': '🧁',
	'the tea garden': '🍵',
	'the waterfall': '💦',
	'the museum': '🏛️',
	'the swimming pool': '🏊',
	'the little hill': '⛰️',
	'the bookstore': '📕'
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
	tricycle: '🛴',
	minibus: '🚐',
	ship: '🚢',
	'cable car': '🚡',
	taxi: '🚕',
	'pickup truck': '🛻'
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
	'a bag of candy': '🍬',
	'a new soccer ball': '⚽',
	'a green water bottle': '🧃',
	'a lunchbox of sandwiches': '🥪',
	'a bunch of bananas': '🍌',
	'a bag of oranges': '🍊',
	'a red balloon': '🎈',
	'a small camera': '📷',
	"mom's homemade chocolate cake": '🍰',
	'a purple backpack': '🎒',
	'a small guitar': '🎸',
	'a big watermelon': '🍉',
	'a wooden toy car': '🚙',
	'a sketchbook and crayons': '🖍️',
	'a flask of warm tea': '🫖'
};

const COMPANION_EMOJI: Record<string, string> = {
	'their cat named Milo': '🐱',
	'their little sibling': '👶',
	'their dog named Coklat': '🐶',
	'their best friend': '🤝',
	'their grandfather': '👴',
	'their pet bird named Kiki': '🐦',
	'their older sibling': '🧑',
	'their classmate': '🎒',
	'their grandmother': '👵',
	'their father': '👨',
	'their mother': '👩',
	'their cousin': '🧒',
	'their pet rabbit named Pipi': '🐰',
	'their neighbor': '🏘️'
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
	'played on the swings': '🛝',
	'drew the scenery': '🖼️',
	'played hide-and-seek': '🙈',
	'sang songs together': '🎵',
	'ate lunch together': '🍙',
	'played soccer': '⚽',
	'picked oranges': '🍊',
	'took photos together': '📸',
	'watched the butterflies': '🦋',
	'blew soap bubbles': '🫧',
	'built a sandcastle': '🏰'
};

const REASON_EMOJI: Record<string, string> = {
	"celebrate grandma's birthday": '🎉',
	'help harvest the garden': '🥕',
	'deliver lunch to dad': '🍱',
	'find a gift for mom': '🎁',
	'watch an art performance': '🎨',
	'enjoy the school holiday': '☀️',
	'visit grandpa who was sick': '🤒',
	'join the village event': '🎊',
	'join a drawing contest': '🏆',
	'buy fresh fruit': '🛒',
	'meet an old friend': '👋',
	'learn to grow vegetables': '🥬',
	'see the flowers in bloom': '🌸',
	'return a borrowed book': '📗'
};

const TIME_EMOJI: Record<string, string> = {
	'One sunny morning': '🌤️',
	'One cool evening': '🍃',
	'After the rain stopped': '🌈',
	'As the sun began to set': '🌇',
	'On Sunday': '📅',
	'When the holidays came': '🧳',
	'On Wednesday': '🗓️',
	'On Saturday morning': '🌅',
	'One hot afternoon': '☀️',
	'When a gentle breeze blew': '🌬️',
	'After school': '🏫'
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
