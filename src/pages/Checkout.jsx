import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { MapPin, Truck, CreditCard, ArrowRight } from 'lucide-react';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        zipCode: '',
        country: '',
        phone: ''
    });

    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/cart');
        }
        // Fetch saved profile address if available
        const fetchProfile = async () => {
            if (!user) return;
            const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
            if (data) {
                setFormData({
                    fullName: data.full_name || '',
                    address: data.address || '',
                    city: data.city || '',
                    zipCode: data.zip_code || '',
                    country: data.country || '',
                    phone: data.phone || ''
                });
            }
        };
        fetchProfile();
    }, [user, navigate, cartItems]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (!user) throw new Error('Please log in to place an order.');

            // 1. Create Order
            const estimatedDelivery = new Date();
            estimatedDelivery.setDate(estimatedDelivery.getDate() + 5); // 5 days from now

            const { data: orderData, error: orderError } = await supabase
                .from('orders')
                .insert([{
                    user_id: user.id,
                    total: getCartTotal(),
                    status: 'pending',
                    shipping_address: formData,
                    estimated_delivery: estimatedDelivery
                }])
                .select()
                .single();

            if (orderError) throw orderError;

            // 2. Create Order Items
            const orderItems = cartItems.map(item => ({
                order_id: orderData.id,
                product_id: item.id,
                quantity: item.quantity,
                price: item.price
            }));

            const { error: itemsError } = await supabase
                .from('order_items')
                .insert(orderItems);

            if (itemsError) throw itemsError;

            // 3. Update Profile Address (optional, saves for next time)
            await supabase.from('profiles').upsert({
                id: user.id,
                full_name: formData.fullName,
                address: formData.address,
                city: formData.city,
                zip_code: formData.zipCode,
                country: formData.country,
                phone: formData.phone,
                updated_at: new Date()
            });

            // 4. Clear Cart and Redirect
            clearCart();
            navigate(`/order-success/${orderData.id}`);

        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to place order: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-stone-900 mb-8">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <MapPin className="text-green-700" size={20} /> Shipping Address
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                                <input required name="fullName" value={formData.fullName} onChange={handleChange} type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Address</label>
                                <input required name="address" value={formData.address} onChange={handleChange} type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none" placeholder="123 Eco St" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">City</label>
                                    <input required name="city" value={formData.city} onChange={handleChange} type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none" placeholder="Green City" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Zip Code</label>
                                    <input required name="zipCode" value={formData.zipCode} onChange={handleChange} type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none" placeholder="12345" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Country</label>
                                    <input required name="country" value={formData.country} onChange={handleChange} type="text" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none" placeholder="Earth" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Phone</label>
                                    <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none" placeholder="+1 234 567 890" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <CreditCard className="text-green-700" size={20} /> Payment Method
                        </h2>
                        <div className="p-4 bg-stone-50 rounded-lg text-sm text-stone-600 border border-stone-200">
                            <p className="font-semibold">Mock Payment Gateway</p>
                            <p>No actual charge will be made. Click "Place Order" to confirm.</p>
                        </div>
                    </div>

                    <button
                        disabled={loading}
                        className="w-full py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                        {loading ? 'Processing...' : (
                            <>Place Order <ArrowRight size={20} /></>
                        )}
                    </button>
                </form>

                <div className="h-fit bg-stone-50 p-6 rounded-2xl sticky top-24">
                    <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-6">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span>{item.quantity}x {item.name}</span>
                                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-stone-200 pt-4 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
