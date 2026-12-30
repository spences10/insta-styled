import { expect, test } from 'vite-plus/test';
import css from '../../instagram.css?raw';
import { filtersList } from './index.js';

test('the picker lists each filter in Instagram.css exactly once', () => {
	const filters = Array.from(
		css.matchAll(/\.filter-([\w-]+)\s*\{/g),
		(match) => match[1],
	);
	expect(filtersList.toSorted()).toEqual(
		[...new Set(filters)].sort(),
	);
});
