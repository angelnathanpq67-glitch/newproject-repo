import { MenuItemModel } from './models/MenuItem';
import { DealModel } from './models/Deal';
import type { MenuItem, Deal } from '../types';

// Omit 'id' as MongoDB will generate it
type SeedMenuItem = Omit<MenuItem, 'id'>;
type SeedDeal = Omit<Deal, 'id'>;

const SEED_MENU_ITEMS: SeedMenuItem[] = [
  // Appetizers
  {
    name: 'Bruschetta',
    description: 'Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.',
    price: 8.99,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Bruschetta',
    category: 'Appetizers',
  },
  {
    name: 'Fried Calamari',
    description: 'Lightly battered and fried squid, served with a zesty marinara sauce.',
    price: 12.99,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Calamari',
    category: 'Appetizers',
  },
  // Main Courses
  {
    name: 'Spaghetti Carbonara',
    description: 'Classic pasta with pancetta, egg yolk, Parmesan cheese, and a touch of black pepper.',
    price: 18.50,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Carbonara',
    category: 'Main Courses',
  },
  {
    name: 'Margherita Pizza',
    description: 'A simple yet delicious pizza with fresh mozzarella, San Marzano tomatoes, and basil.',
    price: 15.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Pizza',
    category: 'Main Courses',
  },
  {
    name: 'Grilled Salmon',
    description: 'Perfectly grilled salmon fillet served with roasted asparagus and a lemon-dill sauce.',
    price: 24.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Salmon',
    category: 'Main Courses',
  },
  // Desserts
  {
    name: 'Tiramisu',
    description: 'A classic coffee-flavored Italian dessert. Ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese.',
    price: 9.50,
    imageUrl: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.kingarthurbaking.com%2Frecipes%2Ftiramisu-recipe&psig=AOvVaw22fp_N0QKMZ50mQ4U2TXzv&ust=1762329329005000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIjaibyC2JADFQAAAAAdAAAAABAE',
    category: 'Desserts',
  },
  {
    name: 'Panna Cotta',
    description: 'An Italian dessert of sweetened cream thickened with gelatin and molded. Served with a berry coulis.',
    price: 8.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Panna+Cotta',
    category: 'Desserts',
  },
    // Beverages
  {
    name: 'Espresso',
    description: 'A full-flavored, concentrated form of coffee that is served in "shots".',
    price: 3.50,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Espresso',
    category: 'Beverages',
  },
  {
    name: 'Sparkling Water',
    description: 'Crisp and refreshing sparkling mineral water.',
    price: 4.00,
    imageUrl: 'https://placehold.co/600x400/c54d23/fdf2e9?text=Water',
    category: 'Beverages',
  },
];

const SEED_DEALS: SeedDeal[] = [
    {
        title: 'Lunch Special',
        description: 'Monday-Friday, 12-3 PM: Any pizza and a soft drink for only $18!',
    },
    {
        title: 'Happy Hour',
        description: 'Daily from 4-6 PM: 50% off all appetizers and select drinks.',
    }
];

export const seedDatabase = async () => {
    try {
        const menuItemCount = await MenuItemModel.countDocuments();
        if (menuItemCount === 0) {
            console.log('No menu items found. Seeding database...');
            await MenuItemModel.insertMany(SEED_MENU_ITEMS);
            console.log('Menu items seeded successfully.');
        } else {
            console.log('Menu items already exist. Skipping seeding.');
        }

        const dealCount = await DealModel.countDocuments();
        if (dealCount === 0) {
            console.log('No deals found. Seeding database...');
            await DealModel.insertMany(SEED_DEALS);
            console.log('Deals seeded successfully.');
        } else {
            console.log('Deals already exist. Skipping seeding.');
        }
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};
