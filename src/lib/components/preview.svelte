<script lang="ts">
	import {
		Check,
		ChevronsLeftRight,
		CodeXml,
		Columns2,
		Layers,
		Maximize2,
		X,
	} from '@lucide/svelte';
	import { onDestroy, type Snippet } from 'svelte';
	import { filterName } from '#lib/utils/index.js';

	let {
		src,
		alt,
		filter,
		children,
	}: { src: string; alt: string; filter: string; children: Snippet } =
		$props();
	let compare = $state(false);
	let split = $state(50);
	let copied = $state('');
	let timer: ReturnType<typeof setTimeout>;
	let preview: HTMLElement;
	let lightbox: HTMLDialogElement;
	let fallback: HTMLDialogElement;
	let code = $state('');
	const comparing = $derived(compare && filter !== '');
	const name = $derived(filterName(filter));
	onDestroy(() => clearTimeout(timer));

	// Capture the actual CSS, including Instagram.css's colour overlays.
	function filterCSS() {
		const selector = `.filter-${filter}`;
		const style = getComputedStyle(preview);
		const background = style.getPropertyValue('--overlay');
		const rule = `filter: ${style.filter};`;
		if (!background) return `${selector} {\n  ${rule}\n}`;
		return `${selector} {
  position: relative;
  ${rule}
}

${selector}::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: ${background};
  mix-blend-mode: ${style.getPropertyValue('--blend')};
}`;
	}

	async function copyCSS() {
		const id = filter;
		code = filterCSS();
		try {
			await navigator.clipboard.writeText(code);
			copied = id;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = ''), 1700);
		} catch {
			fallback.showModal();
		}
	}
</script>

<div class="editor">
	<div class="canvas" style:--split={comparing ? `${split}%` : '0%'}>
		{#if comparing}<img {src} alt="" />{/if}
		<div class="layer">
			<figure
				bind:this={preview}
				class={filter && `filter-${filter}`}
			>
				<img {alt} {src} />
			</figure>
		</div>
		{#if comparing}
			<input
				name="comparison"
				type="range"
				aria-label="Before and after"
				bind:value={split}
			/>
			<div class="divider">
				<span><ChevronsLeftRight size={22} /></span>
			</div>
		{/if}
		<div class="badge glass" aria-live="polite">
			<Layers size={17} />{comparing ? `Original / ${name}` : name}
		</div>
		<button
			class="expand glass"
			aria-label="Expand preview"
			onclick={() => lightbox.showModal()}
		>
			<Maximize2 size={19} />
		</button>
	</div>
	<div class="tools">
		{@render children()}
		<div class="actions">
			<button
				class="control"
				disabled={!filter}
				aria-label="Compare"
				title="Compare with original"
				aria-pressed={comparing}
				onclick={() => (compare = !compare)}
			>
				<Columns2 size={18} /><span>Compare</span>
			</button>
			<button
				class="control dark"
				disabled={!filter}
				onclick={copyCSS}
				aria-live="polite"
			>
				{#if copied && copied === filter}
					<Check size={18} /> Copied!
				{:else}
					<CodeXml size={19} /> Copy CSS
				{/if}
			</button>
		</div>
	</div>
</div>

<dialog bind:this={lightbox} aria-label={`${name} preview`}>
	<figure class={filter && `filter-${filter}`}>
		<img {alt} {src} />
	</figure>
	<button
		class="expand glass"
		aria-label="Close preview"
		onclick={() => lightbox.close()}
	>
		<X size={21} />
	</button>
</dialog>
<dialog bind:this={fallback} aria-label="Filter CSS">
	<button
		class="expand glass"
		aria-label="Close CSS"
		onclick={() => fallback.close()}
	>
		<X size={20} />
	</button>
	<pre>{code}</pre>
</dialog>

<style>
	.editor {
		display: grid;
		grid-template-rows: 1fr auto;
		gap: 24px;
		min-width: 0;
		min-height: 0;
	}
	.canvas {
		position: relative;
		isolation: isolate;
		border-radius: 20px;
		overflow: hidden;
		background: #e6e5e1;
	}
	.layer {
		clip-path: inset(0 0 0 var(--split));
	}
	.layer,
	input {
		position: absolute;
		inset: 0;
	}
	figure {
		margin: 0;
		width: 100%;
		height: 100%;
	}
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 23%;
	}
	.glass {
		display: flex;
		align-items: center;
		justify-content: center;
		position: absolute;
		background: #1113189c;
		backdrop-filter: blur(14px);
		color: #fff;
		border: 1px solid #ffffff40;
		border-radius: 100px;
		z-index: 2;
	}
	.badge {
		left: 20px;
		bottom: 20px;
		padding: 10px 16px;
		font-weight: 600;
		font-size: 15px;
		gap: 8px;
		pointer-events: none;
	}
	.expand {
		bottom: 20px;
		right: 20px;
		width: 42px;
		height: 42px;
	}
	.expand:hover {
		background: #151514;
	}
	input {
		width: 100%;
		height: 100%;
		margin: 0;
		cursor: ew-resize;
		z-index: 1;
		opacity: 0;
	}
	.divider {
		position: absolute;
		left: var(--split);
		top: 0;
		bottom: 0;
		width: 2px;
		transform: translateX(-50%);
		background: white;
		box-shadow: 0 0 6px #0004;
	}
	.divider span {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: white;
		width: 44px;
		height: 44px;
		box-shadow: 0 1px 8px #0003;
	}
	input:focus-visible + .divider span {
		outline: 3px solid var(--accent);
	}
	.tools,
	.actions {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.tools {
		justify-content: space-between;
	}
	.actions .dark {
		min-width: 130px;
	}
	.control[aria-pressed='true'] {
		background: #fff0e9;
		border-color: var(--accent);
		color: #ae3806;
	}
	dialog {
		border: 0;
		padding: 0;
		border-radius: 14px;
		max-width: 94vw;
		max-height: 94dvh;
	}
	dialog::backdrop {
		background: #141414dc;
	}
	dialog img {
		max-height: 94dvh;
		width: auto;
		max-width: 94vw;
	}
	pre {
		padding: 30px 30px 68px;
		white-space: pre-wrap;
	}
	@media (max-width: 1050px) {
		.actions span {
			display: none;
		}
		.actions button:first-child {
			padding: 0;
			width: 42px;
		}
	}
	@media (max-width: 800px) {
		.editor {
			gap: 16px;
			grid-template-rows: var(--photo-height) auto;
			position: sticky;
			top: 0;
			z-index: 3;
			background: var(--paper);
			padding-block: 12px;
			margin-block: -12px;
		}
		.canvas {
			border-radius: 15px;
		}
		.badge {
			bottom: 12px;
			left: 12px;
			padding: 8px 12px;
			font-size: 13px;
		}
		.expand {
			bottom: 12px;
			right: 12px;
			width: 38px;
			height: 38px;
		}
		.actions {
			gap: 6px;
			flex-shrink: 0;
		}
		.actions .dark {
			padding: 0 10px;
			min-width: 102px;
			font-size: 13px;
			gap: 5px;
		}
	}
</style>
