export type Category = 'Burgers' | 'Sides' | 'Drinks' | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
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
    name: 'Classic Burger',
    category: 'Burgers',
    price: 1290,
    photo: '/photos/classic-burger.jpg',
  },
  {
    id: 'double-cheeseburger',
    name: 'Double Cheeseburger',
    category: 'Burgers',
    price: 1690,
    photo: '/photos/double-cheeseburger.jpg',
  },
  {
    id: 'chicken-burger',
    name: 'Crispy Chicken Burger',
    category: 'Burgers',
    price: 1390,
    photo: '/photos/chicken-burger.jpg',
  },
  {
    id: 'golden-fries',
    name: 'Golden Fries',
    category: 'Sides',
    price: 690,
    photo: '/photos/golden-fries.jpg',
  },
  {
    id: 'chicken-tenders',
    name: 'Chicken Tenders',
    category: 'Sides',
    price: 1190,
    photo: '/photos/chicken-tenders.jpg',
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    category: 'Drinks',
    price: 790,
    photo: '/photos/iced-latte.jpg',
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    category: 'Drinks',
    price: 990,
    photo: '/photos/chocolate-shake.jpg',
  },
  {
    id: 'apple-pie',
    name: 'Apple Pie',
    category: 'Desserts',
    price: 890,
    photo: '/photos/apple-pie.jpg',
  },
];

export function formatPrice(sen: number): string {
  return `RM ${(sen / 100).toFixed(2)}`;
}
