import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })],
	fmt: {
		useTabs: true,
		singleQuote: true,
		printWidth: 70,
		trailingComma: 'all',
		proseWrap: 'always',
		svelte: true,
		ignorePatterns: ['pnpm-lock.yaml', 'src/instagram.css'],
	},
	lint: {
		options: { typeAware: true, typeCheck: true },
	},
	test: {
		css: true,
		include: ['src/**/*.{test,spec}.{js,ts}'],
		expect: { requireAssertions: true },
	},
});
