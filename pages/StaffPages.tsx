import React from 'react';
import { useAppContext } from '../context/AppContext';
import type { Order } from '../types';

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
    const { updateOrderStatus } = useAppContext();

    const handleStatusChange = (status: Order['status']) => {
        updateOrderStatus(order.id, status);
    };
    
    const nextStatusMap: { [key in Order['status']]: Order['status'] | null } = {
        pending: 'preparing',
        preparing: 'ready',
        ready: 'completed',
        completed: null
    };

    const nextActionTextMap: { [key in Order['status']]: string | null } = {
        pending: 'Start Preparing',
        preparing: 'Mark as Ready',
        ready: 'Complete Order',
        completed: null
    };
    
    const next = nextStatusMap[order.status];
    const actionText = nextActionTextMap[order.status];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold">
                        {order.orderType === 'dine-in' ? `Table ${order.tableNumber}` : 'Take-Out'}
                    </h3>
                    <p className="text-sm text-gray-500">ID: {order.id.slice(-6)}</p>
                </div>
                <span className={`px-3 py-1 text-xs sm:text-sm font-semibold rounded-full capitalize ${
                    order.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                    order.status === 'preparing' ? 'bg-blue-200 text-blue-800' :
                    order.status === 'ready' ? 'bg-green-200 text-green-800' :
                    'bg-gray-200 text-gray-800'
                }`}>{order.status}</span>
            </div>
            <div className="mt-4 border-t pt-4 flex-grow">
                <ul className="space-y-1">
                    {order.items.map(item => (
                        <li key={item.id} className="flex justify-between text-sm">
                            <span>{item.name}</span>
                            <span className="font-semibold">x{item.quantity}</span>
                        </li>
                    ))}
                </ul>
            </div>
            {next && actionText && (
                <div className="mt-6">
                    <button 
                        onClick={() => handleStatusChange(next)}
                        className="w-full bg-brand-primary text-white py-2 rounded-md hover:opacity-90 transition-opacity font-semibold"
                    >
                        {actionText}
                    </button>
                </div>
            )}
        </div>
    );
};

export const StaffDashboardPage: React.FC = () => {
    const { state } = useAppContext();
    const activeOrders = state.orders.filter(order => order.status !== 'completed').sort((a, b) => a.createdAt - b.createdAt);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Active Orders</h1>
            {activeOrders.length === 0 ? (
                <div className="bg-white p-8 rounded-lg shadow text-center">
                    <p className="text-gray-600">No active orders at the moment.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {activeOrders.map(order => <OrderCard key={order.id} order={order} />)}
                </div>
            )}
        </div>
    );
};
