export const categories = [
	'All',
	'Warm',
	'Cool',
	'Vintage',
	'B&W',
] as const;
export type Category = (typeof categories)[number];

export const tones: Record<string, Exclude<Category, 'All'>> = {
	'1977': 'Vintage',
	inkwell: 'B&W',
	aden: 'Warm',
	clarendon: 'Cool',
	lofi: 'Vintage',
	amaro: 'Warm',
	ashby: 'Warm',
	brannan: 'Vintage',
	brooklyn: 'Cool',
	charmes: 'Warm',
	crema: 'Vintage',
	dogpatch: 'Vintage',
	earlybird: 'Vintage',
	gingham: 'Cool',
	ginza: 'Warm',
	hefe: 'Warm',
	helena: 'Warm',
	hudson: 'Cool',
	juno: 'Warm',
	kelvin: 'Warm',
	lark: 'Cool',
	ludwig: 'Warm',
	maven: 'Warm',
	mayfair: 'Vintage',
	moon: 'B&W',
	nashville: 'Vintage',
	perpetua: 'Cool',
	poprocket: 'Warm',
	reyes: 'Vintage',
	rise: 'Warm',
	sierra: 'Vintage',
	skyline: 'Cool',
	slumber: 'Vintage',
	stinson: 'Vintage',
	sutro: 'Vintage',
	toaster: 'Warm',
	valencia: 'Warm',
	vesper: 'Warm',
	walden: 'Cool',
	willow: 'B&W',
	'xpro-ii': 'Vintage',
};

export const filtersList = Object.keys(tones);

export function filterName(id: string) {
	if (id === 'lofi') return 'Lo-Fi';
	if (id === 'xpro-ii') return 'X-Pro II';
	return id ? id[0].toUpperCase() + id.slice(1) : 'Original';
}
