// Each word maps to the emoji shown alongside it on the card. The word lists
// are derived from these maps, so every word is guaranteed to have an emoji.

export const CHARACTERS = [
	'Lala',
	'Dodi',
	'Sari',
	'Budi',
	'Nina',
	'Rara',
	'Kiki',
	'Made',
	'Aisyah',
	'Reza',
	'Bima',
	'Citra',
	'Dinda',
	'Fajar',
	'Gita',
	'Hana',
	'Ira',
	'Joko',
	'Kirana',
	'Lulu',
	'Nadia',
	'Oki',
	'Putri',
	'Rani',
	'Sinta',
	'Tio',
	'Wulan',
	'Yuda',
	'Zahra'
];

const DESTINATION_EMOJI: Record<string, string> = {
	'rumah nenek': '🏡',
	'taman kota': '🌳',
	'pasar pagi': '🧺',
	'kebun binatang': '🦁',
	sekolah: '🏫',
	pantai: '🏖️',
	perpustakaan: '📚',
	'rumah paman': '🏠',
	sawah: '🌾',
	'kebun buah': '🍊',
	danau: '🏞️',
	'pasar malam': '🎡',
	'rumah bibi': '🏘️',
	'lapangan desa': '⚽'
};

const TRANSPORT_EMOJI: Record<string, string> = {
	sepeda: '🚲',
	kereta: '🚆',
	mobil: '🚗',
	'perahu kecil': '🛶',
	becak: '🛺',
	bus: '🚌',
	'sepeda motor': '🏍️',
	delman: '🐴',
	'sepeda roda tiga': '🛴'
};

const ITEM_EMOJI: Record<string, string> = {
	'keranjang berisi apel': '🍎',
	'payung kuning': '☂️',
	'buku cerita bergambar': '📖',
	'layang-layang biru': '🪁',
	'bekal nasi kotak': '🍱',
	'seikat bunga matahari': '🌻',
	'boneka kesayangannya': '🧸',
	'topi jerami': '👒',
	'kotak pensil warna-warni': '✏️',
	'sekantong permen': '🍬'
};

const COMPANION_EMOJI: Record<string, string> = {
	'kucingnya yang bernama Milo': '🐱',
	adiknya: '👶',
	'anjingnya yang bernama Coklat': '🐶',
	sahabatnya: '🤝',
	kakeknya: '👴',
	'burung peliharaannya yang bernama Kiki': '🐦',
	kakaknya: '🧑',
	'teman sekelasnya': '🎒'
};

const ACTIVITY_EMOJI: Record<string, string> = {
	'menanam bunga di kebun': '🌷',
	'membaca buku bersama-sama': '📚',
	'mencari kerang di pantai': '🐚',
	'bermain layang-layang': '🪁',
	'membantu memanen padi': '🌾',
	'menonton pertunjukan boneka': '🎭',
	'memberi makan burung merpati': '🕊️',
	'membuat kue bersama': '🎂',
	'menyiram tanaman': '🪴',
	'bermain ayunan': '🛝'
};

const REASON_EMOJI: Record<string, string> = {
	'merayakan ulang tahun nenek': '🎉',
	'membantu memanen hasil kebun': '🥕',
	'mengantar bekal untuk ayah': '🍱',
	'mencari hadiah untuk ibu': '🎁',
	'melihat pertunjukan seni': '🎨',
	'menikmati liburan sekolah': '☀️',
	'menjenguk kakek yang sedang sakit': '🤒',
	'mengikuti acara di desa': '🎊'
};

const TIME_EMOJI: Record<string, string> = {
	'Pagi hari yang cerah': '🌤️',
	'Sore hari yang sejuk': '🍃',
	'Setelah hujan reda': '🌈',
	'Saat matahari mulai terbenam': '🌇',
	'Pada hari Minggu': '📅',
	'Ketika liburan tiba': '🧳'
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
