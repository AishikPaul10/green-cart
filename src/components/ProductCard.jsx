import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-stone-100">
            <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-stone-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.eco_badge && (
                    <span className="absolute top-2 left-2 bg-green-600/90 text-white text-xs font-medium px-2 py-1 rounded-full backdrop-blur-sm">
                        {product.eco_badge}
                    </span>
                )}
            </Link>

            <div className="p-4">
                <div className="text-sm text-green-600 mb-1 font-medium">{product.category}</div>
                <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-stone-900 mb-2 truncate hover:text-green-700 transition">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-stone-900">${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="p-2 bg-stone-100 text-stone-700 rounded-full hover:bg-green-600 hover:text-white transition-colors"
                        title="Add to Cart"
                    >
                        <ShoppingBag size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
