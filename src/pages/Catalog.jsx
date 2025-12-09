import React, { useState } from 'react';
import { Filter, Loader } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

const Catalog = () => {
    const { products, categories, loading } = useProducts();
    const [selectedCategory, setSelectedCategory] = useState("All");

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <Loader className="animate-spin text-green-700" size={48} />
            </div>
        );
    }

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div>
            <div className="bg-stone-50 rounded-2xl p-8 mb-8 text-center">
                <h1 className="text-3xl font-bold text-stone-900 mb-2">Our Catalog</h1>
                <p className="text-stone-600">Browse our complete range of eco-friendly products.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters - Sidebar on Desktop, Top on Mobile */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="sticky top-24 bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                        <div className="flex items-center gap-2 font-bold text-lg mb-4 text-stone-900">
                            <Filter size={20} /> Filters
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-semibold text-sm text-stone-500 uppercase tracking-wider mb-2">Category</h3>
                            <button
                                onClick={() => setSelectedCategory("All")}
                                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === "All" ? "bg-green-100 text-green-800 font-medium" : "text-stone-600 hover:bg-stone-50"}`}
                            >
                                All Products
                            </button>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat ? "bg-green-100 text-green-800 font-medium" : "text-stone-600 hover:bg-stone-50"}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="mb-4 text-stone-500 text-sm">
                        Showing {filteredProducts.length} results
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-stone-50 rounded-xl">
                            <p className="text-stone-500 text-lg">No products found for this category.</p>
                            <button onClick={() => setSelectedCategory("All")} className="mt-4 text-green-700 font-semibold hover:underline">
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Catalog;
