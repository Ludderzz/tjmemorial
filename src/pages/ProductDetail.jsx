import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft, ShoppingBag, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { products, resinColors } from '../data/products';
import { useCartStore, useWishlistStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const related = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedInclusion, setSelectedInclusion] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [visibleAshes, setVisibleAshes] = useState(false);
  const [opal, setOpal] = useState(false);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState(null);

  const { addItem } = useCartStore();
  const wishlist = useWishlistStore();
  const isWished = product ? wishlist.has(product.id) : false;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="font-serif text-3xl mb-4">Product not found</h2>
          <Link to="/shop" className="btn-outline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      toast.error('Please select a ring size', {
        style: { fontFamily: '"Cormorant Garamond", serif', background: '#F9F5EF', color: '#2C2C2C' },
      });
      return;
    }
    for (let i = 0; i < qty; i++) {
      addItem(product, {
        size: selectedSize,
        inclusion: selectedInclusion,
        color: selectedColor,
        visibleAshes,
        opal,
      });
    }
  };

  const handleWishlist = () => {
    wishlist.toggle(product);
    toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist', {
      style: { fontFamily: '"Cormorant Garamond", serif', background: '#F9F5EF', color: '#2C2C2C', border: '1px solid #E8E0D5' },
    });
  };

  const accordionItems = [
    {
      title: 'Product Details',
      content: `This beautiful ${product.name} is handcrafted from 925 sterling silver by TJ in Somerset. Each piece is made to order with a 2-week turnaround time. Made with exceptional care and attention to detail during this meaningful time.`,
    },
    {
      title: 'What Can Be Included?',
      content: 'We can work with ashes, hair, fur, and breastmilk. Each inclusion is carefully set within the resin. You can choose visible or invisible ashes, and optionally add crushed opal for extra sparkle.',
    },
    {
      title: 'Sending Your Inclusion',
      content: 'After placing your order, you will receive instructions for safely sending your inclusion. A small amount is required — we will guide you through the process with care and sensitivity.',
    },
    {
      title: 'Shipping & Returns',
      content: 'All orders are dispatched with tracking. Due to the bespoke nature of memorial jewellery, we are unable to accept returns unless the item is faulty. Please contact us if you have any concerns.',
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 font-body text-sm text-charcoal/50 hover:text-gold transition-colors mb-10"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square bg-cream-dark overflow-hidden">
              {product.badge && (
                <div className="absolute top-4 left-4 z-10 bg-gold text-cream text-[10px] tracking-[0.15em] uppercase px-3 py-1">
                  {product.badge}
                </div>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail strip placeholder */}
            <div className="flex gap-3 mt-4">
              {[product.image].map((img, i) => (
                <div key={i} className="w-20 h-20 bg-cream-dark border-2 border-gold overflow-hidden">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-2">{product.material}</p>
            <h1 className="font-serif text-4xl md:text-5xl font-light text-charcoal leading-tight mb-4">
              {product.name}
            </h1>
            <p className="font-serif text-3xl text-charcoal mb-6">£{product.price.toFixed(2)}</p>
            <div className="w-12 h-px bg-gold mb-6" />
            <p className="font-body text-base text-charcoal/70 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Ring Size */}
            {product.sizes && (
              <div className="mb-6">
                <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal block mb-3">
                  Ring Size {selectedSize && <span className="text-gold normal-case tracking-normal">— {selectedSize}</span>}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 text-sm font-body border transition-all ${
                        selectedSize === size
                          ? 'bg-charcoal text-cream border-charcoal'
                          : 'border-mist text-charcoal hover:border-gold'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusion Type */}
            <div className="mb-6">
              <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal block mb-3">
                Inclusion Type
              </label>
              <div className="flex flex-wrap gap-2">
                {(product.inclusions || ['Ashes', 'Hair', 'Fur', 'Breastmilk']).map(inc => (
                  <button
                    key={inc}
                    onClick={() => setSelectedInclusion(inc)}
                    className={`px-4 py-2 text-sm font-body border transition-all ${
                      selectedInclusion === inc
                        ? 'bg-charcoal text-cream border-charcoal'
                        : 'border-mist text-charcoal hover:border-gold'
                    }`}
                  >
                    {inc}
                  </button>
                ))}
              </div>
            </div>

            {/* Resin Colour */}
            <div className="mb-6">
              <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal block mb-3">
                Resin Colour {selectedColor && <span className="text-gold normal-case tracking-normal">— {selectedColor}</span>}
              </label>
              <div className="flex flex-wrap gap-3">
                {resinColors.map(({ id, label, color }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedColor(label)}
                    title={label}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === label ? 'border-gold scale-110' : 'border-transparent hover:border-gold/50'
                    }`}
                    style={{ backgroundColor: color, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)' }}
                  />
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="mb-8 flex flex-wrap gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleAshes}
                  onChange={e => setVisibleAshes(e.target.checked)}
                  className="accent-gold"
                />
                <span className="font-body text-sm text-charcoal">Visible Ashes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={opal}
                  onChange={e => setOpal(e.target.checked)}
                  className="accent-gold"
                />
                <span className="font-body text-sm text-charcoal">Add Crushed Opal (+sparkle)</span>
              </label>
            </div>

            {/* Qty & Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-mist">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 hover:bg-cream-dark transition-colors">−</button>
                <span className="w-12 text-center font-body">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-4 py-3 hover:bg-cream-dark transition-colors">+</button>
              </div>
              <button
                onClick={handleAddToCart}
                className="btn-gold flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} /> Add to Basket
              </button>
              <button
                onClick={handleWishlist}
                className={`w-12 h-12 border flex items-center justify-center transition-all ${
                  isWished ? 'border-gold text-gold bg-gold/5' : 'border-mist text-charcoal hover:border-gold hover:text-gold'
                }`}
              >
                <Heart size={18} fill={isWished ? 'currentColor' : 'none'} />
              </button>
            </div>

            <p className="font-body text-xs text-charcoal/50 text-center mb-8">
              Free UK shipping · 2-week handcrafting turnaround
            </p>

            {/* Accordion */}
            <div className="border-t border-mist">
              {accordionItems.map(({ title, content }) => (
                <div key={title} className="border-b border-mist">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === title ? null : title)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="font-body text-sm tracking-wide">{title}</span>
                    <ChevronDown
                      size={16}
                      className={`text-gold transition-transform ${openAccordion === title ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openAccordion === title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="pb-4"
                    >
                      <p className="font-body text-sm text-charcoal/60 leading-relaxed">{content}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-light text-charcoal">You May Also Love</h2>
              <div className="w-12 h-px bg-gold mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
