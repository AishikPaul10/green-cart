import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Check, Truck, Shield, Loader } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { getProductById, loading } = useProducts();

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Loader className="animate-spin text-green-700" size={48} />
            </div>
        );
    }

    const product = getProductById(id);

    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-stone-800">Product not found</h2>
                <Link to="/catalog" className="text-green-600 hover:underline mt-4 inline-block">Return to Catalog</Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <Link to="/catalog" className="inline-flex items-center text-stone-500 hover:text-green-700 mb-8 transition">
                <ArrowLeft size={20} className="mr-2" /> Back to Catalog
            </Link>

            <div className="grid md:grid-cols-2 gap-12 bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                <div className="relative aspect-square bg-stone-50 rounded-2xl overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                    {product.eco_badge && (
                        <span className="absolute top-4 left-4 bg-green-600/90 text-white font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                            {product.eco_badge}
                        </span>
                    )}
                </div>

                <div className="space-y-8">
                    <div>
                        <div className="text-green-600 font-medium mb-2">{product.category}</div>
                        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">{product.name}</h1>
                        <div className="text-3xl font-bold text-stone-900">${product.price.toFixed(2)}</div>
                    </div>

                    <div className="prose prose-stone">
                        <p className="text-stone-600 text-lg leading-relaxed">{product.description}</p>
                    </div>

                    <div className="border-t border-stone-100 pt-8 space-y-4">
                        <div className="flex items-center gap-3 text-stone-600">
                            <Check className="text-green-600" size={20} />
                            <span>In stock and ready to ship</span>
                        </div>
                        <div className="flex items-center gap-3 text-stone-600">
                            <Truck className="text-green-600" size={20} />
                            <span>Free carbon-neutral shipping over $50</span>
                        </div>
                        <div className="flex items-center gap-3 text-stone-600">
                            <Shield className="text-green-600" size={20} />
                            <span>30-day eco-friendly return policy</span>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            onClick={() => addToCart(product)}
                            className="w-full md:w-auto px-8 py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform active:scale-95"
                        >
                            <ShoppingBag size={24} />
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
