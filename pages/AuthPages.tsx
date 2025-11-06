// Fix: Create full content for AuthPages.tsx.
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const PortalLoginPage: React.FC = () => {
    const { dispatch } = useAppContext();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const lowerEmail = email.toLowerCase();
        
        const isAdmin = lowerEmail === 'admin@manna.com' && password === 'admin123';
        const isStaff = lowerEmail === 'staff@manna.com' && password === 'staff123';

        if (isAdmin) {
            dispatch({ type: 'LOGIN_PORTAL', payload: { email: lowerEmail } });
            navigate('/admin');
        } else if (isStaff) {
            dispatch({ type: 'LOGIN_PORTAL', payload: { email: lowerEmail } });
            navigate('/staff');
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-brand-secondary p-4">
            <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-lg grid md:grid-cols-2 gap-8">
                <div>
                    <h1 className="text-3xl font-bold text-center mb-2 font-serif text-brand-dark">Portal Login</h1>
                    <p className="text-center text-gray-500 mb-8">For Staff and Admins</p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" placeholder="admin@manna.com" required />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" placeholder="admin123" required />
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <button type="submit" className="w-full bg-brand-primary text-white py-3 rounded-md hover:opacity-90 transition-opacity font-semibold">
                            Login
                        </button>
                    </form>
                    <div className="text-center mt-6">
                        <Link to="/" className="text-sm text-brand-primary hover:underline">&larr; Back to Main Site</Link>
                    </div>
                </div>
                <div className="border-t md:border-t-0 md:border-l border-gray-200 p-0 md:pl-8 pt-6 md:pt-0">
                    <h2 className="text-2xl font-semibold mb-4 text-brand-dark">Role Responsibilities</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-bold text-lg">Admin Access</h3>
                            <p className="text-sm text-gray-600">Grants full control over the application. Admins can manage the menu (add, edit, delete items), create and remove deals, view all order history, see dashboard analytics, and manage staff details.</p>
                        </div>
                         <div>
                            <h3 className="font-bold text-lg">Staff Access</h3>
                            <p className="text-sm text-gray-600">Designed for kitchen and front-of-house staff. Staff can view all active orders and update their status from 'pending' to 'completed'.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};