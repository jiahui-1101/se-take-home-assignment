import type { Language } from './language';

export type Category = 'Burgers' | 'Sides' | 'Drinks' | 'Desserts';

export interface MenuItem {
  id: string;
  name: Record<Language, string>;
  category: Category;
  /** In sen (RM 1.00 = 100), so totals never pick up rounding errors. */
  price: number;
  photo: string;
}

/** One line of a cart or an order. */
export interface OrderLine {
  item: MenuItem;
  quantity: number;
}

export const CATEGORIES: Category[] = ['Burgers', 'Sides', 'Drinks', 'Desserts'];

export const MENU: MenuItem[] = [
  {
    id: 'classic-burger',
    name: { en: 'Classic Burger', ms: 'Burger Klasik', zh: '经典汉堡' },
    category: 'Burgers',
    price: 1290,
    photo: '/photos/classic-burger.jpg',
  },
  {
    id: 'double-cheeseburger',
    name: { en: 'Double Cheeseburger', ms: 'Burger Keju Berganda', zh: '双层芝士汉堡' },
    category: 'Burgers',
    price: 1690,
    photo: '/photos/double-cheeseburger.jpg',
  },
  {
    id: 'chicken-burger',
    name: { en: 'Crispy Chicken Burger', ms: 'Burger Ayam Rangup', zh: '香脆鸡肉汉堡' },
    category: 'Burgers',
    price: 1390,
    photo: '/photos/chicken-burger.jpg',
  },
  {
    id: 'golden-fries',
    name: { en: 'Golden Fries', ms: 'Kentang Goreng', zh: '黄金薯条' },
    category: 'Sides',
    price: 690,
    photo: '/photos/golden-fries.jpg',
  },
  {
    id: 'chicken-tenders',
    name: { en: 'Chicken Tenders', ms: 'Jejari Ayam', zh: '鸡柳条' },
    category: 'Sides',
    price: 1190,
    photo: '/photos/chicken-tenders.jpg',
  },
  {
    id: 'iced-latte',
    name: { en: 'Iced Latte', ms: 'Latte Ais', zh: '冰拿铁' },
    category: 'Drinks',
    price: 790,
    photo: '/photos/iced-latte.jpg',
  },
  {
    id: 'chocolate-shake',
    name: { en: 'Chocolate Shake', ms: 'Milkshake Coklat', zh: '巧克力奶昔' },
    category: 'Drinks',
    price: 990,
    photo: '/photos/chocolate-shake.jpg',
  },
  {
    id: 'apple-pie',
    name: { en: 'Apple Pie', ms: 'Pai Epal', zh: '苹果派' },
    category: 'Desserts',
    price: 890,
    photo: '/photos/apple-pie.jpg',
  },
];

export function formatPrice(sen: number): string {
  return `RM ${(sen / 100).toFixed(2)}`;
}
