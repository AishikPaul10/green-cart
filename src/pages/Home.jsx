
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { supabase } from '../lib/supabaseClient';

const Home = () => {
    const { products } = useProducts();
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="space-y-16">
            {/* Hero Section */}
            <section className="relative bg-green-50 rounded-3xl overflow-hidden p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-6 z-10">
                    <div className="inline-block px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-semibold tracking-wide uppercase">
                        Sustainability First
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-stone-900 leading-tight">
                        Eco-friendly essentials for <span className="text-green-700">conscious living</span>.
                    </h1>
                    <p className="text-xl text-stone-600 max-w-lg">
                        Shop our curated collection of sustainable, biodegradable, and ethically sourced products for a greener home.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <Link to="/catalog" className="px-8 py-3 bg-green-700 text-white font-semibold rounded-full hover:bg-green-800 transition shadow-lg hover:shadow-xl flex items-center gap-2">
                            Shop Now <ArrowRight size={20} />
                        </Link>
                        <Link to="/about" className="px-8 py-3 bg-white text-stone-800 border border-stone-200 font-semibold rounded-full hover:bg-stone-50 transition">
                            Our Mission
                        </Link>
                    </div>
                </div>
                <div className="flex-1 relative">
                    <img
                        src="https://images.pexels.com/photos/775031/pexels-photo-775031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        alt="Eco friendly lifestyle"
                        className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3] transform rotate-2 hover:rotate-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-green-200 rounded-2xl transform -rotate-2 scale-105 z-0 opacity-50"></div>
                </div>
            </section>

            {/* Features */}
            <section className="grid md:grid-cols-3 gap-8 py-8">
                {[
                    { icon: Leaf, title: "100% Eco-Friendly", desc: "All products are biodegradable or recyclable." },
                    { icon: ShieldCheck, title: "Ethically Sourced", desc: "Fair trade and ethical labor practices guaranteed." },
                    { icon: Truck, title: "Carbon Neutral Shipping", desc: "We offset carbon emissions for every delivery." }
                ].map((feature, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="inline-flex p-4 bg-green-50 text-green-700 rounded-full mb-4">
                            <feature.icon size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-stone-900 mb-2">{feature.title}</h3>
                        <p className="text-stone-600">{feature.desc}</p>
                    </div>
                ))}
            </section>

            {/* Featured Products */}
            <section>
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-stone-900">Featured Collection</h2>
                        <p className="text-stone-500 mt-2">Handpicked favorites for a sustainable lifestyle.</p>
                    </div>
                    <Link to="/catalog" className="text-green-700 font-semibold hover:text-green-800 flex items-center gap-1">
                        View All <ArrowRight size={18} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="bg-stone-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h2 className="text-3xl font-bold">Join the Green Movement</h2>
                    <p className="text-stone-300">
                        Subscribe to our newsletter for eco-tips, new product launches, and exclusive offers.
                    </p>
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            const email = e.target.elements.email.value;
                            if (email) {
                                await supabase.from('subscribers').insert({ email });
                                alert("Thanks for subscribing!");
                                e.target.reset();
                            }
                        }}
                        className="flex gap-2 max-w-md mx-auto"
                    >
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-3 rounded-full text-stone-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                        <button type="submit" className="px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition">
                            Subscribe
                        </button>
                    </form>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-800 rounded-full filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-600 rounded-full filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
            </section>
        </div>
    );
};

export default Home;
