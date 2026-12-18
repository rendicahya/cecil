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
	'lapangan desa': '⚽',
	'rumah sepupu': '🏠',
	'toko kue': '🧁',
	'kebun teh': '🍵',
	'air terjun': '💦',
	museum: '🏛️',
	'kolam renang': '🏊',
	'bukit kecil': '⛰️',
	'toko buku': '📕'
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
	'sepeda roda tiga': '🛴',
	angkot: '🚐',
	kapal: '🚢',
	'kereta gantung': '🚡',
	taksi: '🚕',
	'mobil bak terbuka': '🛻'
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
	'sekantong permen': '🍬',
	'bola sepak baru': '⚽',
	'botol minum hijau': '🧃',
	'kotak bekal berisi roti': '🥪',
	'setandan pisang': '🍌',
	'kantong berisi jeruk': '🍊',
	'balon merah': '🎈',
	'kamera kecil': '📷',
	'kue cokelat buatan ibu': '🍰',
	'tas ransel ungu': '🎒',
	'gitar kecil': '🎸',
	'semangka besar': '🍉',
	'mobil-mobilan kayu': '🚙',
	'buku gambar dan krayon': '🖍️',
	'termos berisi teh hangat': '🫖'
};

const COMPANION_EMOJI: Record<string, string> = {
	'kucingnya yang bernama Milo': '🐱',
	adiknya: '👶',
	'anjingnya yang bernama Coklat': '🐶',
	sahabatnya: '🤝',
	kakeknya: '👴',
	'burung peliharaannya yang bernama Kiki': '🐦',
	kakaknya: '🧑',
	'teman sekelasnya': '🎒',
	neneknya: '👵',
	ayahnya: '👨',
	ibunya: '👩',
	sepupunya: '🧒',
	'kelinci peliharaannya yang bernama Pipi': '🐰',
	tetangganya: '🏘️'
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
	'bermain ayunan': '🛝',
	'menggambar pemandangan': '🖼️',
	'bermain petak umpet': '🙈',
	'bernyanyi bersama': '🎵',
	'makan bekal bersama': '🍙',
	'bermain bola': '⚽',
	'memetik buah jeruk': '🍊',
	'berfoto bersama': '📸',
	'melihat kupu-kupu': '🦋',
	'bermain gelembung sabun': '🫧',
	'membangun istana pasir': '🏰'
};

const REASON_EMOJI: Record<string, string> = {
	'merayakan ulang tahun nenek': '🎉',
	'membantu memanen hasil kebun': '🥕',
	'mengantar bekal untuk ayah': '🍱',
	'mencari hadiah untuk ibu': '🎁',
	'melihat pertunjukan seni': '🎨',
	'menikmati liburan sekolah': '☀️',
	'menjenguk kakek yang sedang sakit': '🤒',
	'mengikuti acara di desa': '🎊',
	'mengikuti lomba menggambar': '🏆',
	'membeli buah-buahan segar': '🛒',
	'bertemu teman lama': '👋',
	'belajar menanam sayur': '🥬',
	'melihat bunga yang sedang mekar': '🌸',
	'mengembalikan buku pinjaman': '📗'
};

const TIME_EMOJI: Record<string, string> = {
	'Pagi hari yang cerah': '🌤️',
	'Sore hari yang sejuk': '🍃',
	'Setelah hujan reda': '🌈',
	'Saat matahari mulai terbenam': '🌇',
	'Pada hari Minggu': '📅',
	'Ketika liburan tiba': '🧳',
	'Pada hari Rabu': '🗓️',
	'Pada hari Sabtu pagi': '🌅',
	'Siang hari yang panas': '☀️',
	'Saat angin bertiup sepoi-sepoi': '🌬️',
	'Sepulang sekolah': '🏫'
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
