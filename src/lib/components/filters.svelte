<script lang="ts">
	import { Check, Search } from '@lucide/svelte';
	import {
		categories,
		filterName,
		filtersList,
		tones,
		type Category,
	} from '#lib/utils/index.js';

	let { src, value = $bindable() }: { src: string; value: string } =
		$props();
	let category = $state<Category>('All');
	let search = $state('');
	let grid: HTMLDivElement;
	const query = $derived(search.trim().toLowerCase());
	const results = $derived(
		['', ...filtersList].filter(
			(id) =>
				(category === 'All' || tones[id] === category) &&
				(id.includes(query) ||
					filterName(id).toLowerCase().includes(query)),
		),
	);
</script>

<section aria-labelledby="gallery-title">
	<div class="heading">
		<h2 id="gallery-title">
			Filters <span>{filtersList.length}</span>
		</h2>
		<label>
			<Search size={17} />
			<input
				name="search"
				type="search"
				aria-label="Search filters"
				placeholder="Search filters"
				bind:value={search}
				oninput={() => (grid.scrollTop = 0)}
			/>
		</label>
	</div>
	<div class="categories" role="group" aria-label="Filter style">
		{#each categories as name (name)}
			<button
				aria-pressed={category === name}
				onclick={() => {
					category = name;
					grid.scrollTop = 0;
				}}
			>
				{name}
			</button>
		{/each}
	</div>
	<div class="grid" bind:this={grid}>
		{#each results as id (id)}
			<button
				class="tile"
				aria-pressed={value === id}
				onclick={() => (value = id)}
			>
				<span class="frame">
					<span class={id && `filter-${id}`}>
						<img {src} alt="" />
					</span>
					{#if value === id}
						<span class="selected">
							<Check size={14} strokeWidth={3.2} />
						</span>
					{/if}
				</span>
				{filterName(id)}
			</button>
		{:else}
			<div class="empty" role="status">
				No matching filters
				<button
					onclick={() => {
						search = '';
						category = 'All';
					}}
				>
					Clear filters
				</button>
			</div>
		{/each}
	</div>
</section>

<style>
	section {
		min-width: 0;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.heading,
	h2,
	label,
	.categories,
	.selected {
		display: flex;
		align-items: center;
	}
	.heading {
		justify-content: space-between;
		gap: 12px;
	}
	h2 {
		margin: 0;
		letter-spacing: -0.055em;
		font-size: 28px;
		font-weight: 730;
		gap: 10px;
	}
	h2 span {
		font-size: 13px;
		letter-spacing: 0;
		padding: 3px 8px;
		background: #ecece9;
		color: #62625e;
		border-radius: 8px;
		font-weight: 650;
	}
	label {
		border: 1px solid var(--line);
		border-radius: 11px;
		background: white;
		height: 40px;
		padding: 0 12px;
		gap: 9px;
		color: #767672;
		width: min(54%, 214px);
	}
	label:focus-within {
		outline: 2px solid var(--accent);
	}
	input {
		font: inherit;
		font-size: 14px;
		padding: 0;
		border: none;
		min-width: 0;
		width: 100%;
		outline: none;
		background: none;
		color: var(--ink);
	}
	.categories {
		gap: clamp(5px, 0.55vw, 10px);
	}
	.categories button {
		border-radius: 100px;
		font-size: 13px;
		font-weight: 600;
		padding: 8px clamp(10px, 1.16vw, 18px);
		color: #53534f;
		background: #eeefeb;
	}
	.categories button:hover {
		background: #e0e1dc;
	}
	.categories button[aria-pressed='true'] {
		color: white;
		background: var(--ink);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		align-content: start;
		gap: 19px 16px;
		padding: 6px 12px 6px 6px;
		margin: -2px -12px 0 -6px;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: #d5d6d0 transparent;
	}
	.tile {
		font-size: 14px;
		font-weight: 560;
		color: #4d4d49;
		letter-spacing: -0.015em;
		border-radius: 12px;
	}
	.frame {
		display: block;
		position: relative;
		aspect-ratio: 1.32;
		margin-bottom: 9px;
		border-radius: 12px;
		overflow: hidden;
		background: var(--line);
	}
	.frame > span:first-child,
	img {
		display: block;
		width: 100%;
		height: 100%;
	}
	img {
		object-fit: cover;
		object-position: 50% 23%;
	}
	.tile[aria-pressed='true'] {
		color: #c4420d;
		font-weight: 750;
	}
	.tile[aria-pressed='true'] .frame {
		outline: 3px solid var(--accent);
		outline-offset: 2px;
	}
	.selected {
		position: absolute;
		top: 8px;
		right: 8px;
		width: 23px;
		height: 23px;
		justify-content: center;
		border-radius: 50%;
		color: white;
		background: var(--accent);
		box-shadow: 0 1px 4px #0002;
	}
	.empty {
		grid-column: 1 / -1;
		text-align: center;
		padding: 32px 0;
		color: #62625e;
	}
	.empty button {
		display: block;
		margin: 12px auto;
		font-weight: 650;
		text-decoration: underline;
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		img {
			transition: transform 0.2s;
		}
		.tile:hover img {
			transform: scale(1.06);
		}
	}
	@media (max-width: 1050px) {
		.categories button {
			flex: auto;
			padding: 8px 4px;
		}
		.grid {
			gap: 16px 13px;
		}
	}
	@media (max-width: 800px) {
		section {
			gap: 14px;
		}
		.grid {
			overflow: visible;
		}
		:is(button, input) {
			scroll-margin-top: calc(var(--photo-height) + 92px);
		}
		h2 {
			font-size: 24px;
		}
		input {
			font-size: 16px;
		}
	}
</style>
