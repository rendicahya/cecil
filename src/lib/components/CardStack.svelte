<script lang="ts" module>
	import { CardDeck } from '$lib/stores/cardDeck.svelte';

	/**
	 * One deck for the whole visit, so opening the settings page and coming
	 * back keeps the card being read and the ones already seen.
	 */
	let sharedDeck: CardDeck | null = null;
</script>

<script lang="ts">
	import { browser } from '$app/environment';
	import { difficultyStore } from '$lib/stores/difficulty.svelte';
	import { languageStore } from '$lib/stores/language.svelte';
	import { namesStore } from '$lib/stores/names.svelte';
	import { settingsStore } from '$lib/stores/settings.svelte';
	import { t } from '$lib/i18n';
	import type { StoryCardData } from '$lib/types';
	import StoryCard from './StoryCard.svelte';
	import { stableRotation } from '$lib/utils/hash';

	// Story/question generation must only happen in the browser, so the deck
	// is created on the client, never during prerendering.
	if (browser && !sharedDeck) {
		sharedDeck = new CardDeck(
			difficultyStore.current,
			languageStore.current,
			namesStore.list,
			namesStore.mixBuiltIn,
			{ stories: settingsStore.storyKinds, answers: settingsStore.answerKinds }
		);
	}
	const deck = sharedDeck;

	// Switching difficulty or language reshapes the stories/questions ahead, so the deck resets.
	$effect(() => {
		deck?.setDifficulty(difficultyStore.current);
	});
	$effect(() => {
		deck?.setLanguage(languageStore.current);
	});
	$effect(() => {
		deck?.setNames([...namesStore.list], namesStore.mixBuiltIn);
	});
	$effect(() => {
		deck?.setKinds({
			stories: [...settingsStore.storyKinds],
			answers: [...settingsStore.answerKinds]
		});
	});

	const SWIPE_DISTANCE_THRESHOLD = 110;
	const SWIPE_VELOCITY_THRESHOLD = 0.55; // px/ms
	const EXIT_ANIMATION_MS = 320;
	const SNAP_BACK_MS = 320;
	const SETTLE_ANIMATION_MS = 380;
	const STACK_SETTLE_MS = 380;

	let dragX = $state(0);
	let dragY = $state(0);
	let dragging = $state(false);
	let transitionMs = $state(0);
	let busy = $state(false);

	let pointerId: number | null = null;
	let startX = 0;
	let startY = 0;
	let lastX = 0;
	let lastY = 0;
	let lastT = 0;
	let velocityX = 0;
	let velocityY = 0;

	const visibleStack = $derived(
		deck
			? [deck.current, ...deck.upcoming].filter((c): c is StoryCardData => Boolean(c)).slice(0, 3)
			: []
	);

	const dragProgress = $derived(Math.min(1, Math.abs(dragX) / SWIPE_DISTANCE_THRESHOLD));
	const frontRotation = $derived(dragX / 18);

	function stackTransform(position: number, id: string): string {
		const baseY = position * 14;
		const baseScale = 1 - position * 0.045;
		const rotate = stableRotation(id, 2.5 + position * 1.5);

		if (position === 1) {
			const y = baseY - dragProgress * baseY;
			const scale = baseScale + dragProgress * (1 - baseScale);
			return `translateY(${y}px) scale(${scale}) rotate(${rotate}deg)`;
		}
		return `translateY(${baseY}px) scale(${baseScale}) rotate(${rotate}deg)`;
	}

	/** Front card follows the pointer/exit animation; cards behind it settle into the stack. */
	function transformFor(position: number, id: string): string {
		return position === 0
			? `translate(${dragX}px, ${dragY}px) rotate(${frontRotation}deg)`
			: stackTransform(position, id);
	}

	function transitionFor(position: number): string {
		if (position === 0) {
			return dragging ? 'none' : `transform ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
		}
		return dragging ? 'none' : `transform ${STACK_SETTLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
	}

	function onPointerDown(event: PointerEvent) {
		if (busy || !deck) return;
		const target = event.currentTarget as HTMLElement;
		pointerId = event.pointerId;
		target.setPointerCapture(pointerId);
		startX = event.clientX;
		startY = event.clientY;
		lastX = event.clientX;
		lastY = event.clientY;
		lastT = performance.now();
		velocityX = 0;
		velocityY = 0;
		dragging = true;
		transitionMs = 0;
	}

	function onPointerMove(event: PointerEvent) {
		if (!dragging || event.pointerId !== pointerId) return;
		dragX = event.clientX - startX;
		dragY = event.clientY - startY;
		const now = performance.now();
		const dt = now - lastT;
		if (dt > 0) {
			velocityX = (event.clientX - lastX) / dt;
			velocityY = (event.clientY - lastY) / dt;
			lastX = event.clientX;
			lastY = event.clientY;
			lastT = now;
		}
	}

	function onPointerUp(event: PointerEvent) {
		if (!dragging || event.pointerId !== pointerId) return;
		dragging = false;
		pointerId = null;

		const absX = Math.abs(dragX);
		const absY = Math.abs(dragY);
		const horizontal = absX >= absY;
		const distance = horizontal ? absX : absY;
		const speed = horizontal ? Math.abs(velocityX) : Math.abs(velocityY);

		const farEnough = distance > SWIPE_DISTANCE_THRESHOLD;
		const fastEnough = speed > SWIPE_VELOCITY_THRESHOLD;

		if (farEnough || fastEnough) {
			if (horizontal) {
				commitSwipe(dragX < 0 ? 'left' : 'right');
			} else {
				commitSwipe(dragY < 0 ? 'up' : 'down');
			}
		} else {
			snapBack();
		}
	}

	function snapBack() {
		transitionMs = SNAP_BACK_MS;
		dragX = 0;
		dragY = 0;
	}

	function commitSwipe(direction: 'left' | 'right' | 'up' | 'down') {
		if (busy || !deck) return;
		busy = true;
		transitionMs = EXIT_ANIMATION_MS;
		const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 800;
		const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
		const distanceX = viewportWidth * 1.15;
		const distanceY = viewportHeight * 1.15;

		switch (direction) {
			case 'left':
				dragX = -distanceX;
				dragY += 30;
				break;
			case 'right':
				dragX = distanceX;
				dragY += 30;
				break;
			case 'up':
				dragY = -distanceY;
				dragX += 15;
				break;
			case 'down':
				dragY = distanceY;
				dragX += 15;
				break;
		}

		setTimeout(() => {
			deck?.next();
			transitionMs = SETTLE_ANIMATION_MS;
			dragX = 0;
			dragY = 0;
			busy = false;
		}, EXIT_ANIMATION_MS);
	}

	function goForward() {
		if (busy || !deck) return;
		commitSwipe('left');
	}

	function goBack() {
		if (busy || !deck?.canGoPrev) return;
		transitionMs = SETTLE_ANIMATION_MS;
		deck.prev();
	}

	function onKeydown(event: KeyboardEvent) {
		const target = event.target as HTMLElement | null;
		if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

		if (event.key === 'ArrowRight') {
			event.preventDefault();
			goForward();
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			goBack();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

<div class="flex w-full flex-col items-center">
	<div class="relative mx-auto aspect-[3/4] w-full max-w-[420px]">
		{#if visibleStack.length === 0}
			<div
				class="absolute inset-0 flex animate-pulse items-center justify-center rounded-[28px] border border-black/5 bg-white/60 dark:border-white/10 dark:bg-white/5"
			>
				<p class="font-display text-sm font-semibold text-stone-400 dark:text-stone-500">
					{t('preparingCards')}
				</p>
			</div>
		{/if}
		{#each visibleStack as card, position (card.id)}
			<div
				class="absolute inset-0 rounded-[28px]"
				class:touch-none={position === 0}
				class:select-none={position === 0}
				class:pointer-events-none={position !== 0}
				class:cursor-grabbing={position === 0 && dragging}
				class:cursor-grab={position === 0 && !dragging}
				style="transform: {transformFor(position, card.id)}; transition: {transitionFor(
					position
				)}; z-index: {30 - position};"
				onpointerdown={position === 0 ? onPointerDown : undefined}
				onpointermove={position === 0 ? onPointerMove : undefined}
				onpointerup={position === 0 ? onPointerUp : undefined}
				onpointercancel={position === 0 ? onPointerUp : undefined}
				role={position === 0 ? 'group' : undefined}
				aria-roledescription={position === 0 ? 'kartu cerita' : undefined}
				aria-hidden={position !== 0}
			>
				<StoryCard {card} />
			</div>
		{/each}
	</div>
</div>
