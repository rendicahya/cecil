/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />
/// <reference types="@sveltejs/kit" />

import { base, build, files, prerendered, version } from '$service-worker';

const sw = self as unknown as ServiceWorkerGlobalScope;

const APP_CACHE = `cecil-app-${version}`;
/** Google Fonts responses, kept across versions so the app still looks right offline. */
const FONT_CACHE = 'cecil-fonts';
const FONT_HOSTS = new Set(['fonts.googleapis.com', 'fonts.gstatic.com']);

// Everything the app needs to run offline: the JS/CSS bundles, static files
// and the prerendered page itself.
// (Deduplicated: cache.addAll rejects a list that names the same URL twice.)
const APP_FILE_SET = new Set([...build, ...files, ...prerendered, `${base}/`]);
const APP_FILES = [...APP_FILE_SET];

sw.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(APP_CACHE)
			.then((cache) => cache.addAll(APP_FILES))
			// Take over as soon as the new build is cached; the page then offers a reload.
			.then(() => sw.skipWaiting())
	);
});

sw.addEventListener('activate', (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(
					keys
						.filter((key) => key !== APP_CACHE && key !== FONT_CACHE)
						.map((key) => caches.delete(key))
				)
			)
			.then(() => sw.clients.claim())
	);
});

sw.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET') return;
	const url = new URL(request.url);

	if (FONT_HOSTS.has(url.hostname)) {
		event.respondWith(cacheFirst(request, FONT_CACHE));
		return;
	}
	if (url.origin !== sw.location.origin) return;

	// The update check must always hit the network, never a cached copy.
	if (url.pathname.endsWith('/_app/version.json')) return;

	if (request.mode === 'navigate') {
		event.respondWith(networkFirst(request));
		return;
	}
	if (APP_FILE_SET.has(url.pathname)) {
		event.respondWith(cacheFirst(request, APP_CACHE));
	}
});

async function cacheFirst(request: Request, cacheName: string): Promise<Response> {
	const cache = await caches.open(cacheName);
	const cached = await cache.match(request);
	if (cached) return cached;
	const response = await fetch(request);
	if (response.ok || response.type === 'opaque') {
		cache.put(request, response.clone());
	}
	return response;
}

/** Fresh page when online; the cached app shell when offline. */
async function networkFirst(request: Request): Promise<Response> {
	const cache = await caches.open(APP_CACHE);
	try {
		const response = await fetch(request);
		if (response.ok) cache.put(request, response.clone());
		return response;
	} catch {
		return (
			(await cache.match(request)) ??
			(await cache.match(`${base}/`)) ??
			new Response('Offline', { status: 503 })
		);
	}
}
