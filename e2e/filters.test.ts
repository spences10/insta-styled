import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
	await page.goto('/');
});

test('compare a filter and return to the original', async ({
	page,
}) => {
	const preview = page.getByRole('figure');
	await page.getByRole('button', { name: 'Inkwell' }).click();
	await expect(preview).toHaveCSS('filter', /grayscale\(1\)/);
	await page.getByRole('button', { name: 'Compare' }).click();
	const split = page.getByRole('slider');
	await split.press('ArrowRight');
	await expect(split).toHaveValue('51');
	await expect(preview.locator('..')).toHaveCSS('clip-path', /51%/);
	await page
		.getByRole('button', { name: 'Original', exact: true })
		.click();
	await expect(preview).toHaveCSS('filter', 'none');
	await expect(split).toBeHidden();
});

test('search within a style and clear an empty result', async ({
	page,
}) => {
	await page.getByRole('button', { name: 'B&W' }).click();
	await page.getByRole('searchbox').fill('aden');
	await page.getByRole('button', { name: 'Clear filters' }).click();
	await expect(page.getByRole('searchbox')).toHaveValue('');
	await expect(
		page.getByRole('button', { name: 'Aden' }),
	).toBeVisible();
});

test('copy both parts of a filter with a colour overlay', async ({
	page,
	context,
}) => {
	await context.grantPermissions([
		'clipboard-read',
		'clipboard-write',
	]);
	await page.getByRole('button', { name: 'Earlybird' }).click();
	await page.getByRole('button', { name: 'Copy CSS' }).click();
	await expect(
		page.getByRole('button', { name: 'Copied!' }),
	).toBeVisible();
	const css = await page.evaluate(() =>
		navigator.clipboard.readText(),
	);
	expect(css).toContain('.filter-earlybird::before');
	expect(css).toContain('radial-gradient(');
	expect(css).toContain('mix-blend-mode: multiply');
});

test('a local photo follows the selected filter into the enlarged view', async ({
	page,
}) => {
	await page
		.locator('input[type=file]')
		.setInputFiles('static/photos/city.webp');
	await expect(
		page.getByRole('figure').locator('img'),
	).toHaveAttribute('src', /^blob:/);
	await page.getByRole('button', { name: 'Expand preview' }).click();
	const dialog = page.getByRole('dialog');
	await expect(dialog.getByRole('img')).toHaveAttribute(
		'alt',
		'city.webp',
	);
	await expect(dialog.getByRole('figure')).toHaveCSS(
		'filter',
		/sepia/,
	);
	await page.keyboard.press('Escape');
	await expect(dialog).toBeHidden();
});
