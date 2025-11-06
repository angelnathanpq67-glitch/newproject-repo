// Fix: Create full content for App.tsx to set up routing and layout.
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';

import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';
import StaffLayout from './components/StaffLayout';
import { HomePage, MenuPage, CartPage, AboutPage, PaymentPage, OrderSuccessPage } from './pages/CustomerPages';
import { StaffDashboardPage } from './pages/StaffPages';
import { AdminDashboardPage, AdminMenuPage, AdminOrdersPage, AdminDealsPage, AdminStaffPage } from './pages/AdminPages';
import { PortalLoginPage } from './pages/AuthPages';

const CustomerLayout = () => (
    <div className="flex flex-col min-h-screen bg-brand-light">
        <Header />
        <main className="flex-grow">
            <Outlet />
        </main>
        <Footer />
    </div>
);

const ProtectedAdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { state } = useAppContext();
    if (state.user?.role !== 'admin') {
        return <Navigate to="/portal-login" replace />;
    }
    return children;
};

const ProtectedStaffRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { state } = useAppContext();
    if (state.user?.role !== 'staff') {
        return <Navigate to="/portal-login" replace />;
    }
    return children;
};

const AppContent: React.FC = () => {
    const { state } = useAppContext();

    if (state.loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-brand-light">
                <div className="text-center">
                    <h1 className="text-3xl font-serif text-brand-primary mb-4">The Manna Restaurant</h1>
                    <p className="text-lg text-gray-600">Loading deliciousness...</p>
                </div>
            </div>
        );
    }

    if (state.error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
                <div className="text-center">
                     <h1 className="text-2xl font-bold text-red-700 mb-4">Something went wrong</h1>
                     <p className="text-gray-700">Could not connect to the server. Please ensure the backend is running and try again.</p>
                     <p className="text-sm text-red-600 mt-2">Error: {state.error}</p>
                </div>
            </div>
        );
    }
    
    return (
         <Router>
            <Routes>
            <Route path="/" element={<CustomerLayout />}>
                <Route index element={<HomePage />} />
                <Route path="menu" element={<MenuPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="payment" element={<PaymentPage />} />
                <Route path="order-success" element={<OrderSuccessPage />} />
            </Route>

            <Route path="/staff" element={<ProtectedStaffRoute><StaffLayout /></ProtectedStaffRoute>}>
                <Route index element={<StaffDashboardPage />} />
                <Route path="dashboard" element={<StaffDashboardPage />} />
            </Route>

            <Route path="/admin" element={<ProtectedAdminRoute><AdminLayout /></ProtectedAdminRoute>}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="menu" element={<AdminMenuPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="deals" element={<AdminDealsPage />} />
                <Route path="staff" element={<AdminStaffPage />} />
            </Route>
            
            <Route path="/portal-login" element={<PortalLoginPage />} />
            </Routes>
        </Router>
    );
};


const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
