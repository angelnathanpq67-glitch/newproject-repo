// Fix: Create full content for CustomerPages.tsx.
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import MenuItemCard from '../components/MenuItemCard';
// Fix: Import `Navigate` component from `react-router-dom`.
import { useNavigate, Link, useLocation, Navigate } from 'react-router-dom';
import Card from '../components/Card';
//import Card from '@/components/Card';

export const HomePage: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="container mx-auto px-4 py-24 text-center flex flex-col items-center">
            <h1 className="text-5xl md:text-6xl font-bold font-serif text-brand-dark mb-4">Welcome to Manna</h1>
            <p className="text-lg md:text-xl text-gray-600 mb-12">Where every meal is a divine experience.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <button 
                    onClick={() => navigate('/menu')}
                    className="bg-brand-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                    Browse Menu
                </button>
                 <button 
                    onClick={() => navigate('/menu')}
                    className="bg-white text-brand-dark border border-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                    Place Order
                </button>
            </div>
            <div>
                  <div className="flex space-x-4 p-4">
      <Card
        backgroundImage="./pages/Dessert.jpg"
        title="Desserts"
        description="presenting Delicious cheescake here!"
      />
      <Card
        backgroundImage="./pages/pizza.jpg"
        title="Pizza"
        description="yummy cheesy pizzaa"
      />
       <Card
        backgroundImage="./pages/salad.jpg"
        title="Salads"
        description="stay fit with our starter"
      />
       <Card
        backgroundImage="./pages/Penne.jpg"
        title="Pastas"
        description="stay precious with our chessy penne"
      />
 </div>
            </div>
        </div>
        
    );
};

export const AboutPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-center font-serif mb-12">About The Manna Restaurant</h1>
            <div className="max-w-3xl mx-auto text-center text-gray-700 space-y-6">
                <p>Founded in 2023, The Manna Restaurant was born from a passion for authentic flavors and a desire to create a memorable dining experience. Our name is inspired by the idea of divine nourishment, and we strive to make every dish a heavenly delight for your senses.</p>
                <p>We believe in using only the freshest, locally-sourced ingredients to craft our dishes. Our culinary team, led by world-renowned chefs, brings a modern twist to timeless recipes, ensuring a menu that is both familiar and exciting.</p>
                <p>Come join us and be a part of our story. We look forward to serving you.</p>
            </div>
        </div>
    );
};

export const MenuPage: React.FC = () => {
    const { state } = useAppContext();
    const { menuItems } = state;

    const categories = [...new Set(menuItems.map(item => item.category))];

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-center mb-12 font-serif">Our Menu</h1>
            {categories.map(category => (
                 <div key={category} className="mb-12">
                     <h2 className="text-3xl font-semibold mb-6 border-b-2 border-brand-primary pb-2">{category}</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {menuItems.filter(item => item.category === category).map(item => (
                            <MenuItemCard key={item.id} item={item} />
                        ))}
                    </div>
                 </div>
            ))}
           
        </div>
    );
};


export const CartPage: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const navigate = useNavigate();
    const { cart } = state;

    const [orderType, setOrderType] = useState<'dine-in' | 'take-out'>('dine-in');
    const [tableNumber, setTableNumber] = useState('');
    const [roomNumber, setRoomNumber] = useState('');

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleQuantityChange = (id: string, quantity: number) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    };

    const handleRemove = (id: string) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: id });
    };

    const handleProceedToPayment = () => {
        if (orderType === 'dine-in' && !tableNumber) {
            alert('Please enter a table number for dine-in orders.');
            return;
        }
        navigate('/payment', { state: { cart, total, orderType, tableNumber, roomNumber } });
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-gray-600">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/menu" className="mt-6 inline-block bg-brand-primary text-white px-6 py-2 rounded-md font-semibold hover:opacity-90">Browse Menu</Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
                {/* Cart items list */}
                <div className="space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4">
                           <div className="flex items-center flex-1 mb-4 sm:mb-0">
                                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                                <div>
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between w-full sm:w-auto">
                                <div className="flex items-center space-x-2">
                                   <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} className="p-1 rounded-full text-gray-600 hover:bg-gray-200">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
                                    </button>
                                    <span className="font-semibold w-8 text-center">{item.quantity}</span>
                                    <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} className="p-1 rounded-full text-gray-600 hover:bg-gray-200">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
                                    </button>
                                </div>
                                <div className="flex items-center space-x-2 sm:space-x-4 ml-4">
                                    <span className="font-bold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                                    <button onClick={() => handleRemove(item.id)} className="p-1 rounded-full text-red-500 hover:bg-red-100">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Details Form */}
                <div className="mt-8 border-t pt-6">
                    <h2 className="text-xl font-semibold mb-4">Order Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block font-medium mb-2">Order Type</label>
                            <div className="flex space-x-2 rounded-lg bg-gray-200 p-1">
                                <button onClick={() => setOrderType('dine-in')} className={`w-full py-2 rounded-md text-sm font-medium ${orderType === 'dine-in' ? 'bg-white shadow' : 'text-gray-600'}`}>Dine-In</button>
                                <button onClick={() => setOrderType('take-out')} className={`w-full py-2 rounded-md text-sm font-medium ${orderType === 'take-out' ? 'bg-white shadow' : 'text-gray-600'}`}>Take-Out</button>
                            </div>
                        </div>
                        {orderType === 'dine-in' && (
                            <>
                                <div>
                                    <label htmlFor="tableNumber" className="block font-medium mb-2">Table Number</label>
                                    <input id="tableNumber" type="text" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} className="border rounded-md px-3 py-2 w-full" placeholder="e.g. 12" required />
                                </div>
                                <div>
                                    <label htmlFor="roomNumber" className="block font-medium mb-2">Room Number (Optional)</label>
                                    <input id="roomNumber" type="text" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} className="border rounded-md px-3 py-2 w-full" placeholder="e.g. A-101" />
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Total and CTA */}
                <div className="mt-6 flex flex-col sm:flex-row justify-end items-center">
                    <span className="text-xl font-bold mb-4 sm:mb-0">Total: ${total.toFixed(2)}</span>
                    <button onClick={handleProceedToPayment} className="w-full sm:w-auto sm:ml-4 bg-brand-primary text-white px-6 py-2 rounded-md font-semibold hover:opacity-90">
                        Proceed to Payment
                    </button>
                </div>
            </div>
        </div>
    );
};

export const PaymentPage: React.FC = () => {
    const { placeOrder } = useAppContext();
    const navigate = useNavigate();
    const location = useLocation();

    // Prevent access if no cart data is passed
    if (!location.state) {
        return <Navigate to="/cart" replace />;
    }

    const { cart, total, orderType, tableNumber, roomNumber } = location.state;
    
    const handleConfirmAndPay = async () => {
        const newOrder = {
            items: cart,
            total,
            orderType,
            tableNumber,
            roomNumber,
        };
        const success = await placeOrder(newOrder);
        if (success) {
            navigate('/order-success');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Confirm Your Order</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold border-b pb-3 mb-4">Order Summary</h2>
                    <div className="space-y-3">
                        {cart.map((item: any) => (
                            <div key={item.id} className="flex justify-between">
                                <span className="text-gray-600">{item.name} x {item.quantity}</span>
                                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="mt-6 border-t pt-4">
                        <p><span className="font-semibold">Order Type:</span> <span className="capitalize">{orderType.replace('-', ' ')}</span></p>
                        {orderType === 'dine-in' && <p><span className="font-semibold">Table:</span> {tableNumber}</p>}
                        {roomNumber && <p><span className="font-semibold">Room:</span> {roomNumber}</p>}
                    </div>
                </div>
                 <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                    <div className="space-y-3">
                        <button className="w-full text-left p-3 border rounded-lg hover:bg-gray-50">Cash</button>
                        <button className="w-full text-left p-3 border rounded-lg hover:bg-gray-50">G.Pay</button>
                        <button className="w-full text-left p-3 border rounded-lg hover:bg-gray-50">Card</button>
                        <button className="w-full text-left p-3 border rounded-lg hover:bg-gray-50">Net Banking</button>
                    </div>
                     <button 
                        onClick={handleConfirmAndPay}
                        className="mt-8 w-full bg-brand-primary text-white px-6 py-3 rounded-md font-semibold text-lg hover:opacity-90"
                    >
                        Confirm & Pay
                    </button>
                </div>
            </div>
        </div>
    );
};

export const OrderSuccessPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold text-green-600 mb-4">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-8">Your order is being prepared. Thank you for choosing us!</p>
            <Link to="/menu" className="mt-6 inline-block bg-brand-primary text-white px-6 py-2 rounded-md font-semibold hover:opacity-90">
                Place Another Order
            </Link>
        </div>
    );
};
