import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ShoppingCart, Phone, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { getCartCount } = useCart();
    const { user, signOut } = useAuth();


    return (
        <div className="flex flex-col min-h-screen">
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-green-700 flex items-center gap-2">
                        GreenCart
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link to="/" className="hover:text-green-600 transition">Home</Link>
                        <Link to="/catalog" className="hover:text-green-600 transition">Catalog</Link>
                        <Link to="/about" className="hover:text-green-600 transition">About</Link>
                        <Link to="/contact" className="hover:text-green-600 transition">Contact</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-3">
                                <Link to="/profile" className="flex items-center gap-2 hover:bg-stone-50 px-2 py-1 rounded-full transition group">
                                    <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                                        {user.email[0].toUpperCase()}
                                    </div>
                                    <span className="text-sm font-medium text-stone-600 hidden sm:block group-hover:text-green-700 transition">{user.email.split('@')[0]}</span>
                                </Link>
                            </div>
                        ) : (
                            <Link to="/login" className="p-2 hover:bg-stone-100 rounded-full transition text-stone-600">
                                <User className="w-6 h-6" />
                            </Link>
                        )}

                        <Link to="/cart" className="relative p-2 hover:bg-stone-100 rounded-full transition">
                            <ShoppingCart className="w-6 h-6 text-stone-700" />
                            {getCartCount() > 0 && (
                                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 py-8">
                <Outlet />
            </main>

            <footer className="bg-stone-900 text-stone-400 py-8">
                <div className="container mx-auto px-4 text-center">
                    <p>&copy; {new Date().getFullYear()} GreenCart. Eco-friendly essentials.</p>
                    <Link to="/admin" className="text-xs text-stone-800 hover:text-green-600 mt-2 inline-block opacity-50 hover:opacity-100">Admin</Link>
                </div>
            </footer>

            {/* Floating Customer Care Button */}
            <a
                href="tel:+15551234567"
                className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 hover:scale-110 transition-all z-50 flex items-center justify-center group"
                title="Call Customer Care"
            >
                <Phone className="w-6 h-6" />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap group-hover:pl-2 text-sm font-bold">
                    Call Support
                </span>
            </a>
        </div>
    );
};

export default Layout;
