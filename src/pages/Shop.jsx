import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const handleCategory = (id) => {
    setActiveCategory(id);
    if (id === 'all') searchParams.delete('category');
    else searchParams.set('category', id);
    setSearchParams(searchParams);
  };

  const filtered = products
    .filter(p => activeCategory === 'all' || p.category === activeCategory)
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <div className="bg-cream-dark py-16 px-6 text-center">
        <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3">Discover</p>
        <h1 className="font-serif text-5xl md:text-6xl font-light text-charcoal">Our Collection</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-6" />
        <p className="font-body text-base text-charcoal/60 mt-6 max-w-xl mx-auto">
          Each piece is handcrafted in 925 sterling silver, designed to hold your most precious inclusions.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleCategory(id)}
                className={`font-body text-sm tracking-[0.1em] px-5 py-2 transition-all duration-200 ${
                  activeCategory === id
                    ? 'bg-charcoal text-cream'
                    : 'border border-mist text-charcoal hover:border-gold hover:text-gold'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="font-body text-sm bg-transparent border border-mist px-4 py-2 text-charcoal focus:outline-none focus:border-gold"
            >
              <option value="default">Sort by: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 font-body text-sm px-4 py-2 border transition-colors ${
                showFilters ? 'border-gold text-gold' : 'border-mist text-charcoal hover:border-gold hover:text-gold'
              }`}
            >
              <SlidersHorizontal size={14} />
              Filter
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-cream-dark p-6 flex flex-wrap gap-8 items-center">
                <div>
                  <label className="font-body text-xs tracking-[0.2em] uppercase text-gold block mb-3">Price Range</label>
                  <div className="flex items-center gap-4">
                    <span className="font-body text-sm">£{priceRange[0]}</span>
                    <input
                      type="range"
                      min={0}
                      max={200}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                      className="w-40 accent-gold"
                    />
                    <span className="font-body text-sm">£{priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results count */}
        <p className="font-body text-sm text-charcoal/50 mb-8">
          {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} found
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-charcoal/40">No pieces found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
