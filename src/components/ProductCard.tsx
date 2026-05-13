import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ShoppingBag, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  brandName?: string;
}

export default function ProductCard({ product, onAddToCart, brandName }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-sm">
        <img 
          src={product.images[0] || `https://picsum.photos/seed/${product.id}/600/800`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button 
            onClick={() => onAddToCart(product)}
            className="p-3 bg-white hover:bg-brand-accent hover:text-white rounded-full text-ink transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white hover:bg-brand-accent hover:text-white rounded-full text-ink transition-colors">
            <Eye className="w-5 h-5" />
          </button>
        </div>

        {product.featured && (
          <div className="absolute top-4 left-4 bg-brand-accent text-white py-1 px-3 text-[10px] uppercase font-display tracking-widest">
            Special Edition
          </div>
        )}
      </div>

      <div className="mt-4 text-center">
        <p className="text-[10px] font-display uppercase tracking-widest text-brand-accent mb-1">
          {brandName || 'Brand'}
        </p>
        <h3 className="text-lg font-serif mb-2">{product.name}</h3>
        <p className="font-mono text-sm opacity-80">PKR {product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}
