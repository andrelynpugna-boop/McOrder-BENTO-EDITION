export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'burgers' | 'chicken' | 'drinks' | 'desserts' | 'deals';
  bestSeller?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Big Mac',
    description: 'Two 100% beef patties, a slice of cheese, lettuce, onion and pickles. And the sauce. That sauce...',
    price: 185,
    image: 'https://picsum.photos/seed/bigmac/600/400',
    category: 'burgers',
    bestSeller: true
  },
  {
    id: 'm2',
    name: 'Quarter Pounder',
    description: 'One 100% beef patty, a slice of cheese, lettuce, onion and pickles.',
    price: 195,
    image: 'https://picsum.photos/seed/qpc/600/400',
    category: 'burgers'
  },
  {
    id: 'm3',
    name: 'Chicken McDo',
    description: 'Golden brown, crispy Chicken McDo served with classic McDo rice.',
    price: 135,
    image: 'https://picsum.photos/seed/chicken/600/400',
    category: 'chicken',
    bestSeller: true
  },
  {
    id: 'm4',
    name: '6-pc. McNuggets',
    description: 'Made with white meat chicken, our Chicken McNuggets are juicy and tender.',
    price: 125,
    image: 'https://picsum.photos/seed/nuggets/600/400',
    category: 'chicken'
  },
  {
    id: 'm5',
    name: 'World Famous Fries',
    description: 'Crispy and golden on the outside and fluffy on the inside.',
    price: 75,
    image: 'https://picsum.photos/seed/fries/600/400',
    category: 'deals'
  },
  {
    id: 'm6',
    name: 'Coke Float',
    description: 'Refreshing ice-cold Coke topped with vanilla soft serve and chocolate syrup.',
    price: 55,
    image: 'https://picsum.photos/seed/cokefloat/600/400',
    category: 'drinks'
  },
  {
    id: 'm7',
    name: 'Hot Fudge Sundae',
    description: 'Vanilla soft serve with rich hot fudge topping.',
    price: 49,
    image: 'https://picsum.photos/seed/sundae/600/400',
    category: 'desserts'
  },
  {
    id: 'm8',
    name: 'Apple Pie',
    description: 'Real apples, lightly spiced with cinnamon, inside a flaky, lattice crust.',
    price: 39,
    image: 'https://picsum.photos/seed/applepie/600/400',
    category: 'desserts'
  }
];

export const categories = [
  { id: 'all', name: 'All 🍴' },
  { id: 'deals', name: 'Deals 🎁' },
  { id: 'burgers', name: 'Burgers 🍔' },
  { id: 'chicken', name: 'Chicken 🍗' },
  { id: 'drinks', name: 'Drinks 🥤' },
  { id: 'desserts', name: 'Desserts 🍦' }
];
