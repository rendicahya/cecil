import { languageStore } from './stores/language.svelte';
import type { Language } from './types';

const STRINGS = {
	id: {
		pageTitle: 'Cecil — Cerita Kecil',
		metaDescription:
			'Cecil membantu anak berlatih mendengarkan dan memahami cerita pendek lewat kartu cerita yang bisa digeser.',
		brandTagline: 'Cerita Kecil',
		subtitle: 'Bacakan ceritanya, lalu tanyakan pertanyaannya.',
		preparingCards: 'Menyiapkan kartu cerita…',
		questionsLabel: 'Pertanyaan',
		difficultyGroupLabel: 'Tingkat kesulitan cerita',
		difficultyEasy: 'Mudah',
		difficultyMedium: 'Sedang',
		difficultyHard: 'Sulit',
		languageToIdAria: 'Ganti ke Bahasa Indonesia',
		languageToEnAria: 'Ganti ke Bahasa Inggris',
		themeToLightAria: 'Ganti ke mode terang',
		themeToDarkAria: 'Ganti ke mode gelap',
		themeLightTitle: 'Mode terang',
		themeDarkTitle: 'Mode gelap',
		fullscreenEnter: 'Layar penuh',
		fullscreenExit: 'Keluar dari layar penuh',
		speakStart: 'Bacakan cerita',
		speakStop: 'Hentikan bacaan',
		voiceSelectLabel: 'Pilih suara',
		answersShow: 'Lihat jawaban',
		answersHide: 'Sembunyikan jawaban',
		namesButton: 'Nama di cerita',
		namesTitle: 'Nama di cerita',
		namesHint:
			'Tambahkan nama anak atau teman-temannya agar mereka jadi tokoh cerita. Jika kosong, Cecil memakai nama bawaan.',
		namesPlaceholder: 'Tulis nama…',
		namesAdd: 'Tambah',
		namesRemove: 'Hapus',
		namesEmpty: 'Belum ada nama. Cerita memakai nama bawaan.',
		namesFull: 'Daftar nama sudah penuh.',
		namesMix: 'Sesekali pakai nama lain secara acak juga',
		close: 'Tutup',
		updateAvailable: 'Versi baru Cecil tersedia.',
		updateReload: 'Muat ulang',
		listenLabel: 'Tepuk Kalau Dengar',
		listenPrompt: 'Tepuk tangan tiap dengar'
	},
	en: {
		pageTitle: 'Cecil — Little Stories',
		metaDescription:
			'Cecil helps kids practice listening and reading comprehension through swipeable short-story cards.',
		brandTagline: 'Little Stories',
		subtitle: 'Read the story aloud, then ask the questions.',
		preparingCards: 'Preparing story cards…',
		questionsLabel: 'Questions',
		difficultyGroupLabel: 'Story difficulty level',
		difficultyEasy: 'Easy',
		difficultyMedium: 'Medium',
		difficultyHard: 'Hard',
		languageToIdAria: 'Switch to Indonesian',
		languageToEnAria: 'Switch to English',
		themeToLightAria: 'Switch to light mode',
		themeToDarkAria: 'Switch to dark mode',
		themeLightTitle: 'Light mode',
		themeDarkTitle: 'Dark mode',
		fullscreenEnter: 'Fullscreen',
		fullscreenExit: 'Exit fullscreen',
		speakStart: 'Read story aloud',
		speakStop: 'Stop reading',
		voiceSelectLabel: 'Choose voice',
		answersShow: 'Show answers',
		answersHide: 'Hide answers',
		namesButton: 'Names in the stories',
		namesTitle: 'Names in the stories',
		namesHint:
			"Add your child's name or their friends' names to make them the stars of the stories. If empty, Cecil uses its built-in names.",
		namesPlaceholder: 'Type a name…',
		namesAdd: 'Add',
		namesRemove: 'Remove',
		namesEmpty: 'No names yet. Stories use the built-in names.',
		namesFull: 'The name list is full.',
		namesMix: 'Also use other names at random now and then',
		close: 'Close',
		updateAvailable: 'A new version of Cecil is available.',
		updateReload: 'Reload',
		listenLabel: 'Clap When You Hear',
		listenPrompt: 'Clap when you hear'
	}
} satisfies Record<Language, Record<string, string>>;

export type TranslationKey = keyof (typeof STRINGS)['id'];

export function t(key: TranslationKey): string {
	return STRINGS[languageStore.current][key];
}
