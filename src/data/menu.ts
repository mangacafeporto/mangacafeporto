import type { TranslationKeys } from '../i18n';

type ItemId = keyof TranslationKeys['menu']['items'];
type NoteId = keyof TranslationKeys['menu']['item_notes'];

export interface MenuItem {
  id: ItemId;
  price: number;
  image?: string;
  note?: NoteId;
}

export const drinks: MenuItem[] = [
  { id: 'black_coffee', price: 2, image: 'black-coffee' },
  { id: 'cafe_latte', price: 3.5, image: 'cafe-latte' },
  { id: 'matcha_latte', price: 4.5, image: 'matcha-latte' },
  { id: 'choco_latte', price: 4, image: 'choco-latte' },
  { id: 'tea', price: 2, image: 'tea', note: 'tea' },
  { id: 'honey_tea_latte', price: 3.5, image: 'honey-tea-latte' },
  { id: 'coca_cola', price: 2.5 },
  { id: 'beer', price: 2, note: 'beer' },
  { id: 'wine', price: 3 },
];

export const food: MenuItem[] = [
  { id: 'onigiri', price: 3, image: 'onigiri' },
  { id: 'miso_soup', price: 2, image: 'miso-soup' },
  { id: 'onigiri_set', price: 7, image: 'onigiri-set', note: 'onigiri_set' },
  { id: 'matcha_cake', price: 4.5, image: 'matcha-cake' },
  { id: 'todays_cake', price: 4, image: 'todays-cake' },
  { id: 'anko_butter_sandwich', price: 7, image: 'anko-butter-sandwich' },
  { id: 'tuna_mayo_sandwich', price: 6, image: 'tuna-mayo-sandwich' },
];
