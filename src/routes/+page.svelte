<script lang="ts">
	import '@fontsource-variable/dm-sans';
	import { ArrowUpRight, Upload } from '@lucide/svelte';
	import { onDestroy } from 'svelte';
	import Filters from '#lib/components/filters.svelte';
	import Preview from '#lib/components/preview.svelte';
	import '../instagram.css';

	const samples = [
		{
			src: '/photos/manarola.webp',
			alt: 'Colourful houses on the cliffs of Manarola',
		},
		{
			src: '/photos/portrait.webp',
			alt: 'Portrait against a turquoise wall',
		},
		{ src: '/photos/lake.webp', alt: 'Mountain lake at sunset' },
		{ src: '/photos/city.webp', alt: 'New York street at dusk' },
	];
	let photo = $state(samples[0]);
	let filter = $state('1977');
	let upload = $state<typeof photo>();
	let input: HTMLInputElement;
	let error = $state('');

	async function loadPhoto() {
		const file = input.files?.[0];
		if (!file) return;
		input.value = '';
		error = '';
		const src = URL.createObjectURL(file);
		const image = new Image();
		image.src = src;
		try {
			await image.decode();
		} catch {
			URL.revokeObjectURL(src);
			error = 'Could not open this photo. Try a JPEG, PNG or WebP.';
			return;
		}
		if (upload) URL.revokeObjectURL(upload.src);
		upload = { src, alt: file.name };
		photo = upload;
	}
	onDestroy(() => {
		if (upload) URL.revokeObjectURL(upload.src);
	});
</script>

<svelte:head>
	<title>Insta-Styled — CSS photo filters</title>
	<meta
		name="description"
		content="Preview 41 Instagram-inspired photo filters, compare them with the original and copy the CSS. Photos stay in your browser."
	/>
</svelte:head>

<header>
	<div class="wrap bar">
		<h1>
			<img
				src="/mark.svg"
				alt=""
				width="42"
				height="38"
			/>Insta-Styled
		</h1>
		<a
			href="https://github.com/spences10/insta-styled"
			target="_blank"
			rel="noreferrer"
		>
			GitHub <ArrowUpRight size={17} />
		</a>
		<input
			type="file"
			accept="image/*"
			name="photo"
			hidden
			bind:this={input}
			onchange={loadPhoto}
		/>
		<button class="control dark" onclick={() => input.click()}>
			<Upload size={17} />Upload photo
		</button>
	</div>
</header>
{#if error}<p class="wrap" role="alert">{error}</p>{/if}
<main class="wrap">
	<Preview {...photo} {filter}>
		<div class="samples" role="group" aria-label="Photos">
			{#each
				upload ? [...samples, upload] : samples as sample (sample.src)
			}
				<button
					aria-pressed={photo.src === sample.src}
					onclick={() => {
						photo = sample;
						error = '';
					}}
				>
					<img src={sample.src} alt={sample.alt} />
				</button>
			{/each}
		</div>
	</Preview>
	<Filters src={photo.src} bind:value={filter} />
</main>
<footer class="wrap">
	<span>
		Made by
		<a href="https://scottspence.com">
			Scott Spence <ArrowUpRight size={14} />
		</a>
	</span>
	<a href="https://github.com/picturepan2/instagram.css">
		Instagram.css <ArrowUpRight size={14} />
	</a>
</footer>

<style>
	:global(*) {
		box-sizing: border-box;
	}
	:global(body) {
		--ink: #20211e;
		--line: #dfdfd9;
		--accent: #ff5a24;
		margin: 0;
		--paper: #fafaf8;
		background: var(--paper);
		color: var(--ink);
		font-family: 'DM Sans Variable', sans-serif;
		-webkit-font-smoothing: antialiased;
	}
	:global(button) {
		border: 0;
		padding: 0;
		font: inherit;
		color: inherit;
		cursor: pointer;
		background: none;
	}
	:global(button:disabled) {
		opacity: 0.5;
		cursor: default;
	}
	:global(:is(button, a):focus-visible) {
		outline: 3px solid #1764ca;
		outline-offset: 4px;
	}
	:global(.control) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: white;
		border: 1px solid var(--line);
		height: 44px;
		gap: 9px;
		padding: 0 18px;
		border-radius: 12px;
		font-size: 14px;
		letter-spacing: -0.015em;
		font-weight: 630;
		white-space: nowrap;
	}
	:global(.control:not(:disabled):hover) {
		background: #efefeb;
	}
	:global(.control.dark) {
		color: white;
		background: var(--ink);
		border-color: transparent;
	}
	:global(.control.dark:not(:disabled):hover) {
		background: #3c3c38;
	}
	.wrap {
		width: min(90%, 1320px);
		margin-inline: auto;
	}
	header {
		border-bottom: 1px solid var(--line);
	}
	.bar,
	h1,
	footer,
	a {
		display: flex;
		align-items: center;
	}
	.bar {
		height: 83px;
		gap: 30px;
	}
	h1 {
		margin: 0 auto 0 0;
		font-size: 27px;
		font-weight: 800;
		letter-spacing: -0.06em;
		gap: 10px;
	}
	a {
		color: inherit;
		font-size: 15px;
		font-weight: 600;
		gap: 4px;
		text-decoration: none;
	}
	a:hover {
		text-decoration: underline;
	}
	[role='alert'] {
		color: #af3100;
	}
	main {
		--gap: clamp(24px, 9svh - 40px, 48px);
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(355px, 1fr);
		grid-template-rows: minmax(0, 1fr);
		gap: clamp(28px, 3.6vw, 56px);
		height: clamp(
			530px,
			calc(100svh - 84px - 2 * var(--gap) - 65px),
			min(63vw, 835px)
		);
		margin-block: var(--gap);
	}
	.samples {
		display: flex;
		align-items: center;
		gap: 12px;
		min-width: 0;
	}
	.samples button {
		width: clamp(36px, 3.8vw, 52px);
		aspect-ratio: 1;
		min-width: 0;
		border-radius: 10px;
	}
	.samples img {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: inherit;
		object-fit: cover;
	}
	.samples [aria-pressed='true'] {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}
	footer {
		border-top: 1px solid var(--line);
		height: 65px;
		justify-content: space-between;
		font-size: 13px;
		color: #70716b;
	}
	footer a {
		display: inline-flex;
		color: #51524d;
		font-size: inherit;
	}
	@media (max-width: 1050px) {
		.wrap {
			width: 93%;
		}
		.samples {
			gap: 8px;
		}
	}
	@media (max-width: 800px) {
		.wrap {
			width: min(calc(100% - 36px), 560px);
		}
		.bar {
			height: 68px;
			gap: 12px;
		}
		h1 {
			font-size: 22px;
			gap: 6px;
		}
		h1 img {
			width: 32px;
		}
		.bar a {
			display: none;
		}
		:global(.control) {
			height: 40px;
		}
		.bar button {
			font-size: 13px;
			gap: 6px;
			padding: 0 12px;
		}
		main {
			--photo-height: min(79vw, 41svh);
			height: auto;
			grid-template-columns: 100%;
			grid-template-rows: auto 1fr;
			margin-block: 18px 32px;
			gap: 26px;
		}
		.samples button {
			width: 40px;
			border-radius: 7px;
		}
		.samples {
			overflow-x: auto;
			padding: 6px;
			margin: -6px;
			scrollbar-width: none;
		}
		.samples button {
			min-width: 34px;
		}
		footer {
			font-size: 12px;
		}
	}
</style>
