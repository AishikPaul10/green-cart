import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const total = getCartTotal();

    if (cartItems.length === 0) {
        return (
            <div className="text-center py-20 bg-stone-50 rounded-3xl">
                <div className="bg-white p-6 rounded-full inline-block mb-6 shadow-sm">
                    <ShoppingBag size={48} className="text-stone-300" />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 mb-2">Your cart is empty</h2>
                <p className="text-stone-500 mb-8">Looks like you haven't added any sustainable goodies yet.</p>
                <Link to="/catalog" className="px-8 py-3 bg-green-700 text-white font-semibold rounded-full hover:bg-green-800 transition shadow-lg">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-stone-900 mb-8">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1 space-y-6">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-stone-100 items-center">
                            <div className="w-24 h-24 bg-stone-50 rounded-xl overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-stone-900 text-lg">{item.name}</h3>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-stone-400 hover:text-red-500 transition p-1"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                                <div className="text-green-600 text-sm mb-4">{item.category}</div>

                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-3 bg-stone-50 rounded-lg p-1">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="p-1 hover:bg-white rounded-md transition shadow-sm disabled:opacity-50"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="font-medium w-8 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="p-1 hover:bg-white rounded-md transition shadow-sm"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <div className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={clearCart}
                        className="text-red-500 hover:text-red-700 text-sm font-medium hover:underline"
                    >
                        Clear Cart
                    </button>
                </div>

                <div className="w-full lg:w-96">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 sticky top-24">
                        <h2 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-stone-600">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-stone-600">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div className="border-t border-stone-100 pt-4 flex justify-between font-bold text-lg text-stone-900">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <Link to="/checkout" className="w-full py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition shadow-lg flex items-center justify-center gap-2">
                            Proceed to Checkout <ArrowRight size={20} />
                        </Link>

                        <p className="text-xs text-stone-400 text-center mt-4">
                            Secure checkout powered by Stripe (Mock)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
