// Fix: Create full content for AdminPages.tsx.
import React, { useMemo, useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import type { MenuItem } from '../types';

export const AdminDashboardPage: React.FC = () => {
    const { state } = useAppContext();
    const { orders, menuItems } = state;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const revenue = orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.total, 0);

    const mostOrderedItems = useMemo(() => {
        const itemCounts: { [key: string]: number } = {};
        orders.forEach(order => {
            order.items.forEach(item => {
                itemCounts[item.id] = (itemCounts[item.id] || 0) + item.quantity;
            });
        });
        
        return Object.entries(itemCounts)
            .sort(([, countA], [, countB]) => countB - countA)
            .slice(0, 5)
            .map(([id, count]) => ({
                name: menuItems.find(mi => mi.id === id)?.name || 'Unknown Item',
                count
            }));
    }, [orders, menuItems]);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-500">Total Revenue</h3>
                    <p className="text-3xl font-bold">${revenue.toFixed(2)}</p>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-500">Total Orders</h3>
                    <p className="text-3xl font-bold">{totalOrders}</p>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-500">Pending Orders</h3>
                    <p className="text-3xl font-bold">{pendingOrders}</p>
                </div>
            </div>
            <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold mb-4">Most Ordered Items</h2>
                {mostOrderedItems.length > 0 ? (
                    <ul className="space-y-2">
                        {mostOrderedItems.map((item, index) => (
                            <li key={index} className="flex justify-between p-2 rounded-md hover:bg-gray-50">
                                <span className="font-medium text-gray-700">{item.name}</span>
                                <span className="font-bold text-brand-primary">{item.count} orders</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500">No order data available yet.</p>
                )}
            </div>
        </div>
    );
};

const initialFormState = { name: '', description: '', price: '', category: '' };

export const AdminMenuPage: React.FC = () => {
    const { state, addMenuItem, removeMenuItem, updateMenuItem } = useAppContext();
    const [formData, setFormData] = useState(initialFormState);
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageBase64, setImageBase64] = useState('');

    useEffect(() => {
        if (editingItem) {
            setFormData({
                name: editingItem.name,
                description: editingItem.description,
                price: editingItem.price.toString(),
                category: editingItem.category
            });
            setImagePreview(editingItem.imageUrl);
        } else {
            setFormData(initialFormState);
            setImagePreview(null);
        }
    }, [editingItem]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
                setImageBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCancel = () => {
        setEditingItem(null);
        setImageBase64('');
        const fileInput = document.getElementById('image') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { name, price, category } = formData;
        if (!name || !price || !category) {
            alert('Please fill all required fields.');
            return;
        }

        const payload = {
            ...formData,
            price: parseFloat(price),
            imageUrl: imageBase64 || (editingItem ? editingItem.imageUrl : ''),
        };

        if (editingItem) {
            await updateMenuItem(editingItem.id, payload);
        } else {
             if (!imageBase64) {
                alert('Please upload an image for a new item.');
                return;
            }
            await addMenuItem(payload);
        }
        handleCancel();
    };
    
    const handleDelete = async (id: string) => {
        if(window.confirm('Are you sure you want to delete this menu item?')) {
            await removeMenuItem(id);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Menu Management</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full input" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleInputChange} rows={3} className="mt-1 block w-full input" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                                <label className="block text-sm font-medium text-gray-700">Price</label>
                                <input type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} className="mt-1 block w-full input" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Category</label>
                                <input type="text" name="category" value={formData.category} onChange={handleInputChange} className="mt-1 block w-full input" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Image</label>
                            <input id="image" type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-secondary file:text-brand-primary hover:file:bg-brand-primary/20" />
                        </div>
                        {imagePreview && <img src={imagePreview} alt="Preview" className="mt-4 w-full h-32 object-cover rounded-md" />}
                        <div className="flex items-center space-x-2">
                             <button type="submit" className="flex-1 bg-brand-primary text-white py-2 rounded-md hover:opacity-90 font-semibold">
                                {editingItem ? 'Update Item' : 'Add Item'}
                            </button>
                            {editingItem && (
                                <button type="button" onClick={handleCancel} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 font-semibold">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Current Menu</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {state.menuItems.map(item => (
                            <div key={item.id} className="border rounded-lg p-4 flex flex-col">
                                <img src={item.imageUrl} alt={item.name} className="w-full h-32 object-cover rounded-md mb-4" />
                                <div className="flex-grow">
                                    <h3 className="font-bold">{item.name}</h3>
                                    <p className="text-sm text-gray-500">{item.category}</p>
                                </div>
                                <div className="mt-4 flex justify-between items-center">
                                    <span className="font-semibold text-brand-primary">${item.price.toFixed(2)}</span>
                                    <div className="space-x-2">
                                        <button onClick={() => setEditingItem(item)} className="text-blue-500 hover:text-blue-700 text-sm font-medium">Edit</button>
                                        <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
             <style>{`.input { border: 1px solid #d1d5db; border-radius: 0.375rem; padding: 0.5rem 0.75rem; width: 100%; } .input:focus { outline: 2px solid transparent; outline-offset: 2px; border-color: #c54d23; box-shadow: 0 0 0 1px #c54d23;}`}</style>
        </div>
    );
};

export const AdminOrdersPage: React.FC = () => {
    const { state } = useAppContext();
    const { orders } = state;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Order History</h1>
             <div className="bg-white p-6 rounded-lg shadow">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Order ID</th>
                                <th scope="col" className="px-6 py-3">Date</th>
                                <th scope="col" className="px-6 py-3">Type</th>
                                <th scope="col" className="px-6 py-3">Details</th>
                                <th scope="col" className="px-6 py-3">Items</th>
                                <th scope="col" className="px-6 py-3">Total</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id} className="bg-white border-b">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{order.id.slice(-6)}</td>
                                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleString()}</td>
                                    <td className="px-6 py-4 capitalize">{order.orderType}</td>
                                    <td className="px-6 py-4">{order.tableNumber ? `Table ${order.tableNumber}` : 'Take-Out'}</td>
                                    <td className="px-6 py-4">{order.items.reduce((sum, i) => sum + i.quantity, 0)}</td>
                                    <td className="px-6 py-4">${order.total.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${
                                            order.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                                            order.status === 'preparing' ? 'bg-blue-200 text-blue-800' :
                                            order.status === 'ready' ? 'bg-green-200 text-green-800' :
                                            'bg-gray-200 text-gray-800'
                                        }`}>{order.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export const AdminDealsPage: React.FC = () => {
    const { state, addDeal, removeDeal } = useAppContext();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleAddDeal = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description) return;
        await addDeal({ title, description });
        setTitle('');
        setDescription('');
    };

    const handleRemoveDeal = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this deal?')) {
            await removeDeal(id);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Manage Deals</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Add New Deal</h2>
                    <form onSubmit={handleAddDeal} className="space-y-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" required />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" required />
                        </div>
                        <button type="submit" className="w-full bg-brand-primary text-white py-2 rounded-md hover:opacity-90 font-semibold">Add Deal</button>
                    </form>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Current Deals</h2>
                    <div className="space-y-4">
                        {state.deals.length > 0 ? state.deals.map(deal => (
                            <div key={deal.id} className="border p-4 rounded-md flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold">{deal.title}</h3>
                                    <p className="text-sm text-gray-600">{deal.description}</p>
                                </div>
                                <button onClick={() => handleRemoveDeal(deal.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
                            </div>
                        )) : <p className="text-gray-500">No active deals.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AdminStaffPage: React.FC = () => {
    // Mock staff data
    const staff = [{ email: 'staff@manna.com', role: 'Staff' }];
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Staff Details</h1>
             <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold mb-4">Registered Staff</h2>
                 <ul className="space-y-2">
                    {staff.map(member => (
                        <li key={member.email} className="border p-3 rounded-md">
                            <p className="font-semibold">{member.email}</p>
                            <p className="text-sm text-gray-500">{member.role}</p>
                        </li>
                    ))}
                 </ul>
            </div>
        </div>
    );
};