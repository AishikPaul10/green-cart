import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { User, MapPin, Package, LogOut, Loader } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Profile = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            // Fetch Profile
            const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
            if (profileData) setProfile(profileData);

            // Fetch Orders
            const { data: orderData } = await supabase.from('orders').select('*, order_items(*, product:products(*))').eq('user_id', user.id).order('created_at', { ascending: false });
            if (orderData) setOrders(orderData);

            setLoading(false);
        };

        fetchData();

        // Realtime Subscription for Orders
        const subscription = supabase
            .channel(`user-orders-${user.id}`)
            .on('postgres_changes', {
                event: 'UPDATE',
                schema: 'public',
                table: 'orders',
                filter: `user_id=eq.${user.id}`
            }, (payload) => {
                setOrders(prevOrders => prevOrders.map(o => o.id === payload.new.id ? { ...o, ...payload.new } : o));
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, [user, navigate]);

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'processing': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'shipped': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
            case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-stone-100 text-stone-800 border-stone-200';
        }
    };

    if (loading) return <div className="flex justify-center items-center h-[50vh]"><Loader className="animate-spin text-green-700" size={48} /></div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-stone-900">My Profile</h1>
                    <p className="text-stone-500">Manage your details and view your orders.</p>
                </div>
                <button onClick={handleSignOut} className="px-6 py-2 border border-red-200 text-red-600 rounded-full hover:bg-red-50 transition flex items-center gap-2 font-medium">
                    <LogOut size={18} /> Sign Out
                </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Sidebar / Info */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <User size={20} className="text-green-700" /> Personal Info
                        </h2>
                        <div className="text-sm text-stone-600 space-y-3">
                            <div>
                                <span className="block text-stone-400 text-xs uppercase font-bold tracking-wider">Email</span>
                                {user?.email}
                            </div>
                            {profile?.full_name && (
                                <div>
                                    <span className="block text-stone-400 text-xs uppercase font-bold tracking-wider">Name</span>
                                    {profile.full_name}
                                </div>
                            )}
                            {profile?.phone && (
                                <div>
                                    <span className="block text-stone-400 text-xs uppercase font-bold tracking-wider">Phone</span>
                                    {profile.phone}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <MapPin size={20} className="text-green-700" /> Saved Address
                        </h2>
                        {profile?.address ? (
                            <div className="text-sm text-stone-600 space-y-1">
                                <p className="font-medium">{profile.address}</p>
                                <p>{profile.city}, {profile.zip_code}</p>
                                <p>{profile.country}</p>
                            </div>
                        ) : (
                            <p className="text-sm text-stone-400 italic">No address saved yet. It will be saved when you place an order.</p>
                        )}
                    </div>
                </div>

                {/* Orders List */}
                <div className="md:col-span-2 space-y-6">
                    <h2 className="font-bold text-xl flex items-center gap-2">
                        <Package size={24} className="text-green-700" /> Order History
                    </h2>

                    {orders.length > 0 ? (
                        orders.map(order => (
                            <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 space-y-4 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-center border-b border-stone-100 pb-4">
                                    <div>
                                        <span className="text-sm font-bold text-stone-900 block tracking-wide">ORDER #{order.id.toString().slice(0, 8)}...</span>
                                        <span className="text-xs text-stone-400">{new Date(order.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="text-right flex flex-col items-end gap-1">
                                        <span className="block font-bold text-stone-900 text-lg">${order.total.toFixed(2)}</span>
                                        <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {order.order_items.map(item => (
                                        <div key={item.id} className="flex gap-4 items-center p-2 rounded-lg hover:bg-stone-50 transition">
                                            <img src={item.product?.image} className="w-12 h-12 rounded-lg object-cover bg-stone-100 border border-stone-200" alt="" />
                                            <div className="flex-1 text-sm">
                                                <p className="font-bold text-stone-900">{item.product?.name}</p>
                                                <p className="text-stone-500 text-xs">Qty: {item.quantity} &times; ${item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Link to={`/order-success/${order.id}`} className="block text-center w-full py-3 border-2 border-stone-100 rounded-xl text-sm font-bold text-stone-600 hover:text-stone-900 hover:border-stone-300 hover:bg-stone-50 transition">
                                    Track Order & Details
                                </Link>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-stone-200">
                            <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
                                <Package size={32} />
                            </div>
                            <p className="text-stone-500 font-medium">No orders found yet.</p>
                            <Link to="/catalog" className="text-green-700 font-bold hover:underline mt-2 inline-block">Start Shopping</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
