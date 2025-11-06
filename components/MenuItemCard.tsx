
import React from 'react';
import type { MenuItem } from '../types';
import { useAppContext } from '../context/AppContext';

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const { dispatch } = useAppContext();

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
      <img className="w-full h-48 object-cover" src={item.imageUrl} alt={item.name} />
      <div className="p-6">
        <h3 className="text-xl font-bold text-brand-dark mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-brand-primary">${item.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="bg-brand-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
