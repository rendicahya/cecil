import { browser } from '$app/environment';

const STORAGE_KEY = 'cecil-names';
const MIX_STORAGE_KEY = 'cecil-names-mix';
export const MAX_NAMES = 20;
export const MAX_NAME_LENGTH = 20;

function readInitialNames(): string[] {
	if (!browser) return [];
	try {
		const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
		if (!Array.isArray(parsed)) return [];
		return parsed
			.filter((n): n is string => typeof n === 'string' && n.trim() !== '')
			.slice(0, MAX_NAMES);
	} catch {
		return [];
	}
}

/**
 * The child's own name (and friends' names) to star in the stories. Empty
 * means the built-in names are used.
 */
class NamesStore {
	list = $state<string[]>(readInitialNames());
	/** Also use the built-in names now and then, alongside the custom ones. */
	mixBuiltIn = $state(browser && localStorage.getItem(MIX_STORAGE_KEY) === '1');

	setMixBuiltIn(value: boolean) {
		this.mixBuiltIn = value;
		if (browser) localStorage.setItem(MIX_STORAGE_KEY, value ? '1' : '0');
	}

	/** Returns false when the name is empty, a duplicate, or the list is full. */
	add(raw: string): boolean {
		const name = raw.trim().replace(/\s+/g, ' ').slice(0, MAX_NAME_LENGTH);
		if (!name || this.list.length >= MAX_NAMES) return false;
		if (this.list.some((n) => n.toLowerCase() === name.toLowerCase())) return false;
		this.list = [...this.list, name];
		this.persist();
		return true;
	}

	remove(name: string) {
		this.list = this.list.filter((n) => n !== name);
		this.persist();
	}

	private persist() {
		if (!browser) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(this.list));
	}
}

export const namesStore = new NamesStore();
