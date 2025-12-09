import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { CheckCircle, Package, Truck, Home, Loader, XCircle } from 'lucide-react';

const OrderSuccess = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*, order_items(*, product:products(*))')
                .eq('id', id)
                .single();

            if (!error) setOrder(data);
            setLoading(false);
        };

        fetchOrder();

        // Realtime Subscription
        const subscription = supabase
            .channel(`order-${id}`)
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'orders', filter: `id=eq.${id}` }, (payload) => {
                setOrder(prev => ({ ...prev, ...payload.new }));
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, [id]);

    if (loading) return <div className="flex justify-center items-center h-[50vh]"><Loader className="animate-spin text-green-700" size={48} /></div>;
    if (!order) return <div>Order not found.</div>;

    // Timeline Logic
    const steps = ['pending', 'processing', 'shipped', 'delivered'];
    const currentStepIndex = steps.indexOf(order.status) === -1 ? 0 : steps.indexOf(order.status);

    const getIconForStep = (step) => {
        switch (step) {
            case 'pending': return <Package size={16} />;
            case 'processing': return <Package size={16} />;
            case 'shipped': return <Truck size={16} />;
            case 'delivered': return <Home size={16} />;
            default: return <Package size={16} />;
        }
    };

    return (
        <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${order.status === 'cancelled' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                {order.status === 'cancelled' ? <XCircle size={40} /> : <CheckCircle size={40} />}
            </div>

            <div>
                <h1 className="text-3xl font-bold text-stone-900 mb-2">
                    {order.status === 'cancelled' ? 'Order Cancelled' : 'Order Confirmed!'}
                </h1>
                <p className="text-stone-500">
                    {order.status === 'cancelled'
                        ? `This order has been cancelled.`
                        : `Thank you for shopping. Order #${order.id} is ${order.status}.`}
                </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 text-left">
                <h2 className="text-xl font-bold mb-6">Tracking Information</h2>

                {/* Dynamic Timeline */}
                <div className="relative flex justify-between mb-8">
                    {/* Progress Bar Background */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-stone-100 -z-10 -translate-y-1/2"></div>

                    {/* Active Progress Bar */}
                    <div className="absolute top-1/2 left-0 h-1 bg-green-600 -z-10 -translate-y-1/2 transition-all duration-500 ease-out"
                        style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}>
                    </div>

                    {steps.map((step, index) => {
                        const isCompleted = index <= currentStepIndex;
                        const isCurrent = index === currentStepIndex;

                        return (
                            <div key={step} className="flex flex-col items-center gap-2 bg-white px-2 z-10">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                                    ${isCompleted ? 'bg-green-700 text-white border-green-700 shadow-md' : 'bg-white text-stone-300 border-stone-200'}
                                    ${isCurrent ? 'ring-4 ring-green-100 scale-110' : ''}
                                `}>
                                    {isCurrent && order.status !== 'delivered' && order.status !== 'cancelled' ? (
                                        <Loader size={16} className="animate-spin" />
                                    ) : (
                                        getIconForStep(step)
                                    )}
                                </div>
                                <span className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${isCompleted ? 'text-green-700' : 'text-stone-300'}`}>
                                    {step}
                                </span>
                            </div>
                        );
                    })}
                </div>

                <div className="bg-green-50 p-4 rounded-xl text-green-800 text-sm font-medium mb-6 border border-green-100">
                    <span className="font-bold">Estimated Delivery:</span> {order.estimated_delivery ? new Date(order.estimated_delivery).toLocaleDateString() : 'Pending Confirmation'}
                </div>

                <div className="space-y-4">
                    {order.order_items.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm border-b border-stone-50 pb-2 last:border-0 last:pb-0">
                            <div className="flex items-center gap-3">
                                <img src={item.product?.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                                <span>{item.quantity}x {item.product?.name || 'Item'}</span>
                            </div>
                            <span className="font-semibold">${item.price.toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div className="border-t border-stone-100 mt-6 pt-4 flex justify-between font-bold text-lg text-stone-900">
                    <span>Total Paid</span>
                    <span>${order.total.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex justify-center gap-4">
                <Link to="/catalog" className="text-stone-500 hover:text-stone-900 font-medium px-6 py-2">Continue Shopping</Link>
                <Link to="/profile" className="px-6 py-2 bg-stone-900 text-white rounded-full font-semibold hover:bg-stone-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">View Profile</Link>
            </div>
        </div>
    );
};

export default OrderSuccess;
