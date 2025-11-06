// Fix: Create full content for the Footer component.
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white mt-auto">
            <div className="container mx-auto px-4 py-6 text-center">
                <p>&copy; {new Date().getFullYear()} The Manna Restaurant. All rights reserved.</p>
                <p className="text-sm text-gray-400 mt-2">
                    <Link to="/portal-login" className="hover:underline">Admin/Staff Portal</Link>
                </p>
            </div>
        </footer>
    );
};

export default Footer;