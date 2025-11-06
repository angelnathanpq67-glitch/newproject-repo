// Fix: Create full content for the Header component.
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Header: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const { user, cart } = state;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

    const handleLogout = () => {
        dispatch({ type: 'LOGOUT' });
        setIsMobileMenuOpen(false);
    };

    const navLinkClasses = ({ isActive }: { isActive: boolean }) => `text-gray-600 hover:text-brand-primary ${isActive ? 'text-brand-primary font-semibold' : ''}`;
    const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) => `block py-2 px-4 text-sm ${isActive ? 'bg-brand-secondary text-brand-primary' : 'hover:bg-gray-100'}`;

    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl md:text-3xl font-bold font-serif text-brand-primary">
                    The Manna Restaurant
                </Link>
                <nav className="hidden md:flex items-center space-x-6">
                    <NavLink to="/" className={navLinkClasses} end>Home</NavLink>
                    <NavLink to="/menu" className={navLinkClasses}>Menu</NavLink>
                    <NavLink to="/about" className={navLinkClasses}>About</NavLink>
                </nav>
                <div className="flex items-center space-x-4">
                     <NavLink to="/cart" className="relative text-gray-600 hover:text-brand-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        {cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-3 bg-brand-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {cartItemCount}
                            </span>
                        )}
                    </NavLink>
                    <div className="hidden md:flex items-center">
                        {user && (
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-700">Hi, {user.name}</span>
                                <Link to={user.role === 'admin' ? '/admin' : '/staff'} className="text-sm bg-brand-primary text-white px-3 py-1 rounded-md hover:opacity-90">Portal</Link>
                                <button onClick={handleLogout} className="text-sm bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300">Logout</button>
                            </div>
                        )}
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t">
                    <NavLink to="/" className={mobileNavLinkClasses} end onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/menu" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>Menu</NavLink>
                    <NavLink to="/about" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>About</NavLink>
                    {user && (
                         <div className="p-4 border-t">
                            <span className="block text-gray-700 mb-2">Hi, {user.name}</span>
                            <Link to={user.role === 'admin' ? '/admin' : '/staff'} className="block text-center w-full mb-2 text-sm bg-brand-primary text-white px-3 py-2 rounded-md hover:opacity-90" onClick={() => setIsMobileMenuOpen(false)}>Portal</Link>
                            <button onClick={handleLogout} className="block text-center w-full text-sm bg-gray-200 px-3 py-2 rounded-md hover:bg-gray-300">Logout</button>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
};

export default Header;