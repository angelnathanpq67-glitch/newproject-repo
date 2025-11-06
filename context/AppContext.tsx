// Fix: Create full content for AppContext.tsx for state management.
import React, { createContext, useReducer, useContext, ReactNode, useEffect, useCallback } from 'react';
import type { MenuItem, CartItem, Order, User, Deal } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

interface AppState {
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  deals: Deal[];
  user: User | null;
  loading: boolean;
  error: string | null;
}

type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_MENU_ITEMS'; payload: MenuItem[] }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'SET_DEALS'; payload: Deal[] }
  | { type: 'ADD_TO_CART'; payload: MenuItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOGIN_PORTAL'; payload: { email: string; } }
  | { type: 'LOGOUT' }
  // Actions for performant state updates without re-fetching
  | { type: 'ADD_MENU_ITEM'; payload: MenuItem }
  | { type: 'UPDATE_MENU_ITEM'; payload: MenuItem }
  | { type: 'REMOVE_MENU_ITEM'; payload: string } // payload is id
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: Order }
  | { type: 'ADD_DEAL'; payload: Deal }
  | { type: 'REMOVE_DEAL'; payload: string }; // payload is id

const initialState: AppState = {
  menuItems: [],
  cart: [],
  orders: [],
  deals: [],
  user: null,
  loading: true,
  error: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_MENU_ITEMS':
      return { ...state, menuItems: action.payload };
    case 'SET_ORDERS':
      return { ...state, orders: action.payload };
    case 'SET_DEALS':
      return { ...state, deals: action.payload };
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_FROM_CART': {
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    }
    case 'UPDATE_QUANTITY': {
        return {
            ...state,
            cart: state.cart.map(item =>
                item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
            ).filter(item => item.quantity > 0)
        };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'LOGIN_PORTAL':
        if (action.payload.email.toLowerCase() === 'admin@manna.com') {
            return { ...state, user: { email: 'admin@manna.com', name: 'Admin', role: 'admin' } };
        }
        if (action.payload.email.toLowerCase() === 'staff@manna.com') {
            return { ...state, user: { email: 'staff@manna.com', name: 'Staff', role: 'staff' } };
        }
        return state;
    case 'LOGOUT':
        return { ...state, user: null };
    
    // Direct state manipulation cases for performance
    case 'ADD_MENU_ITEM':
        return { ...state, menuItems: [...state.menuItems, action.payload] };
    case 'UPDATE_MENU_ITEM':
        return { ...state, menuItems: state.menuItems.map(item => item.id === action.payload.id ? action.payload : item) };
    case 'REMOVE_MENU_ITEM':
        return { ...state, menuItems: state.menuItems.filter(item => item.id !== action.payload) };
    case 'ADD_ORDER':
        return { ...state, orders: [action.payload, ...state.orders] }; // Prepend new order
    case 'UPDATE_ORDER_STATUS':
        return { ...state, orders: state.orders.map(order => order.id === action.payload.id ? action.payload : order) };
    case 'ADD_DEAL':
        return { ...state, deals: [...state.deals, action.payload] };
    case 'REMOVE_DEAL':
        return { ...state, deals: state.deals.filter(deal => deal.id !== action.payload) };

    default:
      return state;
  }
};

interface AppContextProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  placeOrder: (order: Omit<Order, 'id' | 'status' | 'createdAt' | 'items'> & { items: CartItem[] }) => Promise<boolean>;
  updateOrderStatus: (id: string, status: Order['status']) => Promise<void>;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (id: string, item: Omit<MenuItem, 'id'>) => Promise<void>;
  removeMenuItem: (id: string) => Promise<void>;
  addDeal: (deal: Omit<Deal, 'id'>) => Promise<void>;
  removeDeal: (id: string) => Promise<void>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const fetchData = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
        const [menuRes, ordersRes, dealsRes] = await Promise.all([
            fetch(`${API_BASE_URL}/menu`),
            fetch(`${API_BASE_URL}/orders`),
            fetch(`${API_BASE_URL}/deals`),
        ]);

        if (!menuRes.ok || !ordersRes.ok || !dealsRes.ok) {
            throw new Error('Network response was not ok');
        }

        const menuItems = await menuRes.json();
        const orders = await ordersRes.json();
        const deals = await dealsRes.json();
        
        dispatch({ type: 'SET_MENU_ITEMS', payload: menuItems });
        dispatch({ type: 'SET_ORDERS', payload: orders });
        dispatch({ type: 'SET_DEALS', payload: deals });
        dispatch({ type: 'SET_ERROR', payload: null });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'An unknown error occurred';
        dispatch({ type: 'SET_ERROR', payload: message });
    } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const placeOrder = async (order: Omit<Order, 'id' | 'status' | 'createdAt' | 'items'> & { items: CartItem[] }): Promise<boolean> => {
    try {
        const res = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...order, status: 'pending', createdAt: Date.now() }),
        });
        if (!res.ok) throw new Error('Failed to place order');
        const newOrder = await res.json();
        dispatch({ type: 'ADD_ORDER', payload: newOrder });
        dispatch({ type: 'CLEAR_CART' });
        return true;
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to place order' });
        return false;
    }
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    try {
        const res = await fetch(`${API_BASE_URL}/orders/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error('Failed to update order status');
        const updatedOrder = await res.json();
        dispatch({ type: 'UPDATE_ORDER_STATUS', payload: updatedOrder });
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to update order status' });
    }
  };
  
  const addMenuItem = async (item: Omit<MenuItem, 'id'>) => {
    try {
        const res = await fetch(`${API_BASE_URL}/menu`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item),
        });
        if (!res.ok) throw new Error('Failed to add menu item');
        const newItem = await res.json();
        dispatch({ type: 'ADD_MENU_ITEM', payload: newItem });
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to add menu item' });
    }
  };

  const updateMenuItem = async (id: string, item: Omit<MenuItem, 'id'>) => {
    try {
        const res = await fetch(`${API_BASE_URL}/menu/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item),
        });
        if (!res.ok) throw new Error('Failed to update menu item');
        const updatedItem = await res.json();
        dispatch({ type: 'UPDATE_MENU_ITEM', payload: updatedItem });
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to update menu item' });
    }
  };
  
  const removeMenuItem = async (id: string) => {
    try {
        const res = await fetch(`${API_BASE_URL}/menu/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to remove menu item');
        dispatch({ type: 'REMOVE_MENU_ITEM', payload: id });
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to remove menu item' });
    }
  };

  const addDeal = async (deal: Omit<Deal, 'id'>) => {
    try {
        const res = await fetch(`${API_BASE_URL}/deals`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(deal),
        });
        if (!res.ok) throw new Error('Failed to add deal');
        const newDeal = await res.json();
        dispatch({ type: 'ADD_DEAL', payload: newDeal });
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to add deal' });
    }
  };

  const removeDeal = async (id: string) => {
    try {
        const res = await fetch(`${API_BASE_URL}/deals/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to remove deal');
        dispatch({ type: 'REMOVE_DEAL', payload: id });
    } catch (error) {
        console.error(error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to remove deal' });
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch, placeOrder, updateOrderStatus, addMenuItem, updateMenuItem, removeMenuItem, addDeal, removeDeal }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};