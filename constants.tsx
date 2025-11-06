// Fix: Create full content for constants.tsx to provide mock menu data.
import type { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Bruschetta',
    description: 'Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.',
    price: 8.99,
    imageUrl: './pages/Bruschetta.jpg',
    category: 'Appetizers',
  },
  {
    id: '2',
    name: 'Fried Calamari',
    description: 'Lightly battered and fried squid, served with a zesty marinara sauce.',
    price: 12.99,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Calamari',
    category: 'Appetizers',
  },
  // Main Courses
  {
    id: '3',
    name: 'Spaghetti Carbonara',
    description: 'Classic pasta with pancetta, egg yolk, Parmesan cheese, and a touch of black pepper.',
    price: 18.50,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Carbonara',
    category: 'Main Courses',
  },
  {
    id: '4',
    name: 'Margherita Pizza',
    description: 'A simple yet delicious pizza with fresh mozzarella, San Marzano tomatoes, and basil.',
    price: 15.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Pizza',
    category: 'Main Courses',
  },
  {
    id: '5',
    name: 'Grilled Salmon',
    description: 'Perfectly grilled salmon fillet served with roasted asparagus and a lemon-dill sauce.',
    price: 24.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Salmon',
    category: 'Main Courses',
  },
  // Desserts
  {
    id: '6',
    name: 'Tiramisu',
    description: 'A classic coffee-flavored Italian dessert. Ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese.',
    price: 9.50,
    imageUrl: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.kingarthurbaking.com%2Frecipes%2Ftiramisu-recipe&psig=AOvVaw22fp_N0QKMZ50mQ4U2TXzv&ust=1762329329005000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIjaibyC2JADFQAAAAAdAAAAABAE',
    category: 'Desserts',
  },
  {
    id: '7',
    name: 'Panna Cotta',
    description: 'An Italian dessert of sweetened cream thickened with gelatin and molded. Served with a berry coulis.',
    price: 8.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Panna+Cotta',
    category: 'Desserts',
  },
    // Beverages
  {
    id: '8',
    name: 'Espresso',
    description: 'A full-flavored, concentrated form of coffee that is served in "shots".',
    price: 3.50,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Espresso',
    category: 'Beverages',
  },
  {
    id: '9',
    name: 'Sparkling Water',
    description: 'Crisp and refreshing sparkling mineral water.',
    price: 4.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Water',
    category: 'Beverages',
  },
];
