import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Package, MessageSquare, Users, Loader, ChevronDown, ChevronUp, MapPin, Box, User } from 'lucide-react';

const Admin = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('orders');

    // Data States
    const [orders, setOrders] = useState([]);
    const [messages, setMessages] = useState([]);
    const [subscribers, setSubscribers] = useState([]);
    const [profiles, setProfiles] = useState([]);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        setLoading(true);
        try {
            // 1. Check Admin Status explicitly for debugging
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('is_admin')
                .eq('id', user.id)
                .single();

            if (profileError) console.error("Profile Check Error:", profileError);
            if (!profile?.is_admin) {
                console.warn("User is NOT admin according to profiles table.");
                alert("Debug: You are not marked as 'is_admin' in the database. Please check Supabase 'profiles' table.");
            }

            // 2. Fetch Orders with explicit error handling
            const { data: ordersData, error: ordersError } = await supabase
                .from('orders')
                .select('*, order_items(*, product:products(*)), profiles(*)')
                .order('created_at', { ascending: false });

            if (ordersError) {
                console.error("Orders Fetch Error:", ordersError);
                alert(`Error fetching orders: ${ordersError.message}. Check console for details.`);
            }

            const { data: messagesData, error: msgError } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
            if (msgError) console.error("Messages Error:", msgError);

            const { data: subsData, error: subError } = await supabase.from('subscribers').select('*').order('created_at', { ascending: false });
            if (subError) console.error("Subscribers Error:", subError);

            const { data: profilesData, error: profError } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
            if (profError) console.error("Profiles List Error:", profError);

            setOrders(ordersData || []);
            setMessages(messagesData || []);
            setSubscribers(subsData || []);
            setProfiles(profilesData || []);
        } catch (err) {
            console.error("Unexpected Error:", err);
            alert("Unexpected error occurred. See console.");
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (id, status) => {
        // Optimistic UI Update
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));

        try {
            await supabase.from('orders').update({ status }).eq('id', id);
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Failed to update status in database.");
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader className="animate-spin text-green-700" size={48} /></div>;

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-stone-900">Admin Dashboard</h1>
                    <p className="text-stone-500">Overview of store performance and management.</p>
                </div>
                <div className="bg-green-50 text-green-800 px-4 py-2 rounded-lg text-sm font-semibold">
                    Admin Access Granted
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={<Package />} title="Orders" value={orders.length} color="blue" />
                <StatCard icon={<MessageSquare />} title="Messages" value={messages.length} color="yellow" />
                <StatCard icon={<Users />} title="Users" value={profiles.length} color="purple" />
                <StatCard icon={<User />} title="Subscribers" value={subscribers.length} color="green" />
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden min-h-[500px]">
                {/* Tabs */}
                <div className="flex border-b border-stone-100 overflow-x-auto">
                    <TabButton active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} label="Order Management" />
                    <TabButton active={activeTab === 'profiles'} onClick={() => setActiveTab('profiles')} label="User Database" />
                    <TabButton active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} label="Inquiries" />
                    <TabButton active={activeTab === 'subscribers'} onClick={() => setActiveTab('subscribers')} label="Newsletter" />
                </div>

                <div className="p-0">
                    {/* ORDERS TAB */}
                    {activeTab === 'orders' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-stone-50 text-stone-500 font-semibold text-sm">
                                    <tr>
                                        <th className="p-4">Reference</th>
                                        <th className="p-4">Customer</th>
                                        <th className="p-4">Date</th>
                                        <th className="p-4">Amount</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100">
                                    {orders.map(order => (
                                        <React.Fragment key={order.id}>
                                            <tr className={`hover:bg-stone-50 transition cursor-pointer ${expandedOrder === order.id ? 'bg-stone-50' : ''}`} onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
                                                <td className="p-4 font-mono text-sm text-stone-600">#{order.id.toString().slice(0, 8)}...</td>
                                                <td className="p-4 font-medium">{order.profiles?.full_name || "Guest / Unknown"}</td>
                                                <td className="p-4 text-sm text-stone-500">{new Date(order.created_at).toLocaleDateString()}</td>
                                                <td className="p-4 font-bold text-stone-900">${order.total.toFixed(2)}</td>
                                                <td className="p-4" onClick={e => e.stopPropagation()}>
                                                    <select
                                                        value={order.status}
                                                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border-0 cursor-pointer focus:ring-2 focus:ring-green-500
                                                            ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                                order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                                    order.status === 'processing' ? 'bg-purple-100 text-purple-700' :
                                                                        'bg-yellow-100 text-yellow-700'}`}
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="processing">Processing</option>
                                                        <option value="shipped">Shipped</option>
                                                        <option value="delivered">Delivered</option>
                                                        <option value="cancelled">Cancelled</option>
                                                    </select>
                                                </td>
                                                <td className="p-4 text-stone-400">
                                                    {expandedOrder === order.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                                </td>
                                            </tr>
                                            {/* EXPANDED DETAILS */}
                                            {expandedOrder === order.id && (
                                                <tr className="bg-stone-50">
                                                    <td colSpan="6" className="p-6">
                                                        <div className="grid md:grid-cols-2 gap-8">
                                                            <div>
                                                                <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2"><Box size={18} /> Order Items</h4>
                                                                <div className="space-y-3">
                                                                    {order.order_items.map((item, idx) => (
                                                                        <div key={idx} className="flex gap-4 items-center bg-white p-3 rounded-lg border border-stone-100">
                                                                            <img src={item.product?.image} className="w-12 h-12 rounded object-cover bg-stone-100" />
                                                                            <div className="flex-1">
                                                                                <div className="font-semibold text-sm">{item.product?.name}</div>
                                                                                <div className="text-xs text-stone-500">${item.price} x {item.quantity}</div>
                                                                            </div>
                                                                            <div className="font-bold text-stone-900">${(item.price * item.quantity).toFixed(2)}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2"><MapPin size={18} /> Shipping & Info</h4>
                                                                <div className="bg-white p-4 rounded-lg border border-stone-100 text-sm space-y-2">
                                                                    <div className="grid grid-cols-[100px_1fr]">
                                                                        <span className="text-stone-400">Full Name:</span>
                                                                        <span className="font-medium">{order.shipping_address?.firstName} {order.shipping_address?.lastName}</span>
                                                                    </div>
                                                                    <div className="grid grid-cols-[100px_1fr]">
                                                                        <span className="text-stone-400">Address:</span>
                                                                        <span className="font-medium">{order.shipping_address?.address}, {order.shipping_address?.city}</span>
                                                                    </div>
                                                                    <div className="grid grid-cols-[100px_1fr]">
                                                                        <span className="text-stone-400">Region:</span>
                                                                        <span className="font-medium">{order.shipping_address?.state}, {order.shipping_address?.zipCode}</span>
                                                                    </div>
                                                                    <div className="grid grid-cols-[100px_1fr]">
                                                                        <span className="text-stone-400">Email:</span>
                                                                        <span className="font-medium text-green-700">{order.shipping_address?.email}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </React.Fragment>
                                    ))}
                                    {orders.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-stone-500">No orders found.</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* PROFILES TAB */}
                    {activeTab === 'profiles' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-stone-50 text-stone-500 font-semibold text-sm">
                                    <tr>
                                        <th className="p-4">Joined</th>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Location</th>
                                        <th className="p-4">Role</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100">
                                    {profiles.map(profile => (
                                        <tr key={profile.id} className="hover:bg-stone-50">
                                            <td className="p-4 text-sm text-stone-500">{new Date(profile.updated_at || Date.now()).toLocaleDateString()}</td>
                                            <td className="p-4 font-medium">{profile.full_name || "N/A"}</td>
                                            <td className="p-4 text-sm">{profile.city || "-"}, {profile.country || "-"}</td>
                                            <td className="p-4">
                                                {profile.is_admin ?
                                                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">Admin</span> :
                                                    <span className="bg-stone-100 text-stone-600 px-2 py-1 rounded text-xs">Customer</span>
                                                }
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* MESSAGES TAB */}
                    {activeTab === 'messages' && (
                        <div className="p-6 space-y-4">
                            {messages.map(msg => (
                                <div key={msg.id} className="border border-stone-100 rounded-xl p-4 hover:shadow-md transition bg-white">
                                    <div className="flex justify-between mb-2">
                                        <h3 className="font-bold text-lg text-stone-900">{msg.subject}</h3>
                                        <span className="text-xs text-stone-400">{new Date(msg.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-stone-500 mb-4 pb-4 border-b border-stone-50">
                                        <span className="bg-stone-100 px-2 py-1 rounded text-xs">From:</span>
                                        <span className="font-medium text-stone-900">{msg.name}</span>
                                        <span className="text-stone-300">|</span>
                                        <span className="text-green-700">{msg.email}</span>
                                    </div>
                                    <p className="text-stone-600 leading-relaxed bg-stone-50 p-4 rounded-lg">{msg.message}</p>
                                    <div className="mt-4 flex gap-2">
                                        <a href={`mailto:${msg.email}`} className="px-4 py-2 bg-stone-900 text-white text-sm font-bold rounded-lg hover:bg-stone-800 transition">Reply via Email</a>
                                    </div>
                                </div>
                            ))}
                            {messages.length === 0 && <p className="text-stone-500 text-center py-10">No messages yet.</p>}
                        </div>
                    )}

                    {/* SUBSCRIBERS TAB */}
                    {activeTab === 'subscribers' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-stone-50 text-stone-500 font-semibold text-sm">
                                    <tr>
                                        <th className="p-4">Subscribed Date</th>
                                        <th className="p-4">Email Address</th>
                                        <th className="p-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100">
                                    {subscribers.map(sub => (
                                        <tr key={sub.id} className="hover:bg-stone-50">
                                            <td className="p-4 text-sm text-stone-500">{new Date(sub.created_at).toLocaleDateString()}</td>
                                            <td className="p-4 font-medium text-stone-900">{sub.email}</td>
                                            <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Active</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// UI Components
const StatCard = ({ icon, title, value, color }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-700',
        yellow: 'bg-yellow-50 text-yellow-700',
        purple: 'bg-purple-50 text-purple-700',
        green: 'bg-green-50 text-green-700'
    };
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center gap-4">
            <div className={`p-4 rounded-xl ${colors[color]}`}>{icon}</div>
            <div>
                <div className="text-2xl font-bold text-stone-900">{value}</div>
                <div className="text-sm font-medium text-stone-500">{title}</div>
            </div>
        </div>
    );
};

const TabButton = ({ active, onClick, label }) => (
    <button
        onClick={onClick}
        className={`px-6 py-4 font-bold text-sm whitespace-nowrap transition border-b-2 
            ${active ? 'border-stone-900 text-stone-900 bg-stone-50' : 'border-transparent text-stone-400 hover:text-stone-600 hover:bg-stone-50'}`}
    >
        {label}
    </button>
);

export default Admin;
