import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../store/cartStore';
import toast from 'react-hot-toast';

export default function ProductCard({ product, index = 0 }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addItem } = useCartStore();
  const wishlist = useWishlistStore();
  const isWished = wishlist.has(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to basket`, {
      style: { fontFamily: '"Cormorant Garamond", serif', background: '#F9F5EF', color: '#2C2C2C', border: '1px solid #E8E0D5' },
      iconTheme: { primary: '#B8966A', secondary: '#F9F5EF' },
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    wishlist.toggle(product);
    toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist', {
      style: { fontFamily: '"Cormorant Garamond", serif', background: '#F9F5EF', color: '#2C2C2C', border: '1px solid #E8E0D5' },
      iconTheme: { primary: '#B8966A', secondary: '#F9F5EF' },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="relative overflow-hidden bg-cream-dark aspect-square">
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 z-10 bg-gold text-cream text-[10px] tracking-[0.15em] uppercase px-3 py-1 font-body">
              {product.badge}
            </div>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-cream/80 backdrop-blur-sm transition-all duration-200 opacity-0 group-hover:opacity-100 hover:bg-cream ${
              isWished ? 'opacity-100 text-gold' : 'text-charcoal hover:text-gold'
            }`}
          >
            <Heart size={15} fill={isWished ? 'currentColor' : 'none'} />
          </button>

          {/* Image */}
          <div className="w-full h-full">
            {!imgLoaded && <div className="absolute inset-0 bg-mist animate-pulse" />}
            <img
              src={product.image}
              alt={product.name}
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          {/* Add to Cart Overlay */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-charcoal/90 backdrop-blur-sm text-cream py-3 flex items-center justify-center gap-2 font-body text-sm tracking-[0.1em] uppercase hover:bg-charcoal transition-colors"
            >
              <ShoppingBag size={14} />
              Add to Basket
            </button>
          </div>
        </div>

        <div className="pt-4 pb-2">
          <p className="font-body text-[11px] tracking-[0.15em] uppercase text-gold mb-1">
            {product.material}
          </p>
          <h3 className="font-serif text-lg leading-snug text-charcoal group-hover:text-gold transition-colors duration-200">
            {product.name}
          </h3>
          <p className="font-serif text-base text-charcoal/70 mt-1">£{product.price.toFixed(2)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
