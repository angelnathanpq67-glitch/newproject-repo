// Fix: Create full content for the AdminLayout component.
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `flex items-center px-4 py-2 rounded-lg transition-colors ${
            isActive ? 'bg-brand-primary/20 text-brand-primary font-semibold' : 'text-gray-600 hover:bg-brand-primary/10'
        }`;

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100">
            <aside className="w-full lg:w-64 bg-white p-4 flex-shrink-0 flex flex-col shadow-md">
                <h1 className="text-2xl font-bold font-serif text-brand-primary mb-8">Admin Panel</h1>
                <nav className="flex-grow">
                    <ul className="space-y-2">
                        <li><NavLink to="/admin/dashboard" className={navLinkClasses} end>Dashboard</NavLink></li>
                        <li><NavLink to="/admin/menu" className={navLinkClasses}>Menu Management</NavLink></li>
                        <li><NavLink to="/admin/orders" className={navLinkClasses}>Order History</NavLink></li>
                        <li><NavLink to="/admin/deals" className={navLinkClasses}>Manage Deals</NavLink></li>
                        <li><NavLink to="/admin/staff" className={navLinkClasses}>Staff Details</NavLink></li>
                    </ul>
                </nav>
                 <div>
                     <NavLink to="/" className="text-sm text-gray-500 hover:text-brand-primary">Back to Main Site</NavLink>
                </div>
            </aside>
            <main className="flex-1 p-4 sm:p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;