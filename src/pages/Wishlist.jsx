import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { items } = useWishlistStore();

  return (
    <div className="min-h-screen pt-24">
      <div className="bg-cream-dark py-16 px-6 text-center">
        <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3">Saved Pieces</p>
        <h1 className="font-serif text-5xl font-light text-charcoal">My Wishlist</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-6" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart size={48} className="text-mist mb-4" />
            <h2 className="font-serif text-3xl text-charcoal/50 mb-4">Your wishlist is empty</h2>
            <p className="font-body text-sm text-charcoal/40 mb-8">Save pieces you love by clicking the heart icon</p>
            <Link to="/shop" className="btn-gold">Browse Collection</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {items.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
