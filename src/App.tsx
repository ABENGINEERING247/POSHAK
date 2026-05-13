import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './lib/firebase';
import { Brand, Product, Category, CartItem } from './types';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ArrowRight, Instagram, Facebook, Mail } from 'lucide-react';

const MOCK_BRANDS: Brand[] = [
  { id: 'khaadi', name: 'Khaadi', logo: '', description: 'Hand-woven craft and contemporary designs.' },
  { id: 'sana-safinaz', name: 'Sana Safinaz', logo: '', description: 'Luxury fashion and pret for the modern woman.' },
  { id: 'gul-ahmed', name: 'Gul Ahmed', logo: '', description: 'A legacy of quality and timeless textile designs.' },
  { id: 'junaid-jamshed', name: 'J.', logo: '', description: 'Soulful traditional wear for every occasion.' },
  { id: 'nishat-linen', name: 'Nishat Linen', logo: '', description: 'Trendy, vibrant, and diverse fabric collections.' }
];

const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', brandId: 'khaadi', categoryId: 'lawn', name: 'Floral Print Unstitched Lawn', price: 4500, description: '3-piece floral printed lawn suit.', images: ['https://picsum.photos/seed/k1/600/800'], stock: 10, featured: true, createdAt: new Date().toISOString() },
  { id: 'p2', brandId: 'sana-safinaz', categoryId: 'luxury', name: 'Luxury Embroidered Chiffon', price: 12500, description: 'Elegant embroidered chiffon with sequins.', images: ['https://picsum.photos/seed/s1/600/800'], stock: 5, featured: true, createdAt: new Date().toISOString() },
  { id: 'p3', brandId: 'gul-ahmed', categoryId: 'silk', name: 'Vibrant Digital Print Silk', price: 8900, description: 'High-quality digital printed silk fabric.', images: ['https://picsum.photos/seed/g1/600/800'], stock: 15, featured: false, createdAt: new Date().toISOString() },
  { id: 'p4', brandId: 'junaid-jamshed', categoryId: 'traditional', name: 'Classic Cotton Kurta Fabric', price: 3200, description: 'Plain breathable cotton for everyday wear.', images: ['https://picsum.photos/seed/j1/600/800'], stock: 20, featured: false, createdAt: new Date().toISOString() },
  { id: 'p5', brandId: 'nishat-linen', name: 'Modern Geometric Lawn', categoryId: 'lawn', price: 4200, description: 'Bold geometric patterns for summer.', images: ['https://picsum.photos/seed/n1/600/800'], stock: 12, featured: true, createdAt: new Date().toISOString() },
  { id: 'p6', brandId: 'khaadi', name: 'Woven Jacquard Collection', categoryId: 'luxury', price: 7800, description: 'Intricate woven jacquard patterns.', images: ['https://picsum.photos/seed/k2/600/800'], stock: 8, featured: false, createdAt: new Date().toISOString() },
];

export default function App() {
  const [brands, setBrands] = useState<Brand[]>(MOCK_BRANDS);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    // In a real app, fetch from Firestore here
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const filteredProducts = selectedBrand 
    ? products.filter(p => p.brandId === selectedBrand)
    : products;

  return (
    <div className="min-h-screen">
      <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} onCartClick={() => setIsCartOpen(true)} />

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=2070"
            alt="Hero Backdrop"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4"
        >
          <span className="text-brand-accent uppercase tracking-[0.5em] text-sm font-display mb-6 block">
            Exquisite Craftsmanship
          </span>
          <h2 className="text-6xl md:text-8xl text-white font-serif mb-8 max-w-4xl italic">
            The Soul of <br /> Pakistani Textiles
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-brand-accent text-white px-10 py-4 uppercase tracking-widest text-xs font-display hover:bg-white hover:text-ink transition-all flex items-center gap-2">
              Explore Collections <ChevronRight className="w-4 h-4" />
            </button>
            <button className="border border-white/50 text-white px-10 py-4 uppercase tracking-widest text-xs font-display hover:bg-white hover:text-ink transition-all">
              Our Legacy
            </button>
          </div>
        </motion.div>
      </header>

      {/* Brand Selection */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-accent uppercase tracking-widest text-xs font-display block mb-2 font-bold font-display">Partnerships</span>
            <h3 className="text-4xl">Distinguished Labels</h3>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <button 
              onClick={() => setSelectedBrand(null)}
              className={`px-6 py-2 border rounded-full text-xs font-display whitespace-nowrap transition-all ${!selectedBrand ? 'bg-ink text-white border-ink' : 'border-ink/20 hover:border-ink'}`}
            >
              All Brands
            </button>
            {brands.map(brand => (
              <button 
                key={brand.id}
                onClick={() => setSelectedBrand(brand.id)}
                className={`px-6 py-2 border rounded-full text-xs font-display whitespace-nowrap transition-all ${selectedBrand === brand.id ? 'bg-ink text-white border-ink' : 'border-ink/20 hover:border-ink'}`}
              >
                {brand.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ProductCard 
                  product={product} 
                  onAddToCart={addToCart}
                  brandName={brands.find(b => b.id === product.brandId)?.name}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-brand-accent uppercase tracking-widest text-xs font-display block mb-4 font-bold">Our Heritage</span>
            <h3 className="text-5xl font-serif">Timeless Fabrics</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { name: 'Lawn', desc: 'Breathable, lightweight cotton perfect for the South Asian summer.', icon: '01' },
              { name: 'Silk', desc: 'Luxurious sheen and soft drape for evening and formal wear.', icon: '02' },
              { name: 'Khaddar', desc: 'Hand-spun, coarse cotton used for winter warmth and craft.', icon: '03' },
              { name: 'Chiffon', desc: 'Sheer, elegant fabric often used for festive dupattas.', icon: '04' },
            ].map((specialty, idx) => (
              <motion.div 
                key={specialty.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-4xl font-serif italic mb-6 opacity-10 group-hover:opacity-40 transition-opacity">
                  {specialty.icon}
                </div>
                <h4 className="text-xl font-serif mb-4">{specialty.name}</h4>
                <p className="text-sm opacity-60 leading-relaxed font-light">{specialty.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection Banner */}
      <section className="bg-brand-primary py-32 px-6 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-5xl font-serif mb-8 italic">Spring / Summer Bloom</h3>
          <p className="text-lg opacity-80 mb-12 font-sans font-light leading-relaxed">
            Experience the lightness of our signature lawn collection. Designed with summer motifs 
            and breathable fabrics, perfect for the vibrant Pakistani seasons.
          </p>
          <button className="group text-white border-b border-white pb-2 flex items-center gap-4 mx-auto tracking-widest uppercase text-xs font-display">
            View Lookbook <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white py-20 px-6 mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-serif italic mb-6">Poshak</h2>
            <p className="opacity-60 max-w-sm mb-8 leading-relaxed font-light">
              Elevating Pakistani textile heritage through curated collections from the nation's 
              most prestigious brands. Quality, tradition, and modern elegance.
            </p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 opacity-60 hover:opacity-100 cursor-pointer" />
              <Facebook className="w-5 h-5 opacity-60 hover:opacity-100 cursor-pointer" />
              <Mail className="w-5 h-5 opacity-60 hover:opacity-100 cursor-pointer" />
            </div>
          </div>
          <div>
            <h4 className="font-display uppercase tracking-widest text-xs font-bold mb-8 opacity-40">Shop</h4>
            <ul className="space-y-4 opacity-80 text-sm font-light">
              <li><a href="#" className="hover:text-brand-accent">New Arrivals</a></li>
              <li><a href="#" className="hover:text-brand-accent">Best Sellers</a></li>
              <li><a href="#" className="hover:text-brand-accent">Bridal Couture</a></li>
              <li><a href="#" className="hover:text-brand-accent">Store Locator</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display uppercase tracking-widest text-xs font-bold mb-8 opacity-40">Support</h4>
            <ul className="space-y-4 opacity-80 text-sm font-light">
              <li><a href="#" className="hover:text-brand-accent">Care Instructions</a></li>
              <li><a href="#" className="hover:text-brand-accent">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-brand-accent">Exchange & Returns</a></li>
              <li><a href="#" className="hover:text-brand-accent">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto py-8 text-[11px] opacity-40 font-display uppercase tracking-widest flex justify-between items-center">
          <p>© 2026 Poshak Fabric Store. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-paper z-[70] luxury-shadow p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-3xl font-serif">Your Bag</h3>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-black/5 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-8 pr-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <p className="opacity-40 mb-6 italic">Your bag is currently empty.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="text-brand-accent border-b border-brand-accent pb-1 text-xs uppercase font-display tracking-widest"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-6 items-center border-b border-ink/5 pb-8">
                      <div className="w-24 aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden">
                        <img 
                          src={item.images[0]} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-serif leading-tight mb-1 font-bold">{item.name}</h4>
                        <p className="text-[10px] uppercase font-display tracking-widest opacity-40 mb-4">Qty: {item.quantity}</p>
                        <p className="font-mono text-sm opacity-80">PKR {item.price.toLocaleString()}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] uppercase font-display opacity-40 hover:opacity-100 hover:text-red-600 transition-all font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="mt-8 pt-8 border-t border-ink/10">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <p className="text-[10px] uppercase font-display opacity-40 mb-1">Subtotal</p>
                      <p className="text-3xl font-serif italic text-brand-accent font-bold">PKR {cartTotal.toLocaleString()}</p>
                    </div>
                  </div>
                  <button className="w-full bg-ink text-white py-4 uppercase tracking-[0.2em] text-xs font-display hover:bg-brand-accent transition-all font-bold">
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
