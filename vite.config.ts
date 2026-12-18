import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Set BASE_PATH=/<repo-name> when building for a GitHub Pages project site.
const envBase = process.env.BASE_PATH;
const base: '' | `/${string}` = envBase?.startsWith('/') ? (envBase as `/${string}`) : '';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ fallback: '404.html' }),
			paths: { base },
			// Ask the server for a newer build every 10 s; the page offers a reload when one appears.
			version: { pollInterval: 10_000 }
		})
	]
});
