import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function CartDrawer() {
  const { items, isOpen, setOpen, removeItem, updateQty, total } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-charcoal/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-cream flex flex-col shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-mist">
              <h2 className="font-serif text-2xl font-light tracking-wide">Your Basket</h2>
              <button onClick={() => setOpen(false)} className="text-charcoal hover:text-gold transition-colors">
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={48} className="text-mist" />
                  <p className="font-serif text-xl text-charcoal/50">Your basket is empty</p>
                  <button onClick={() => setOpen(false)} className="btn-outline mt-4 text-sm">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.cartId} className="flex gap-4 pb-6 border-b border-mist last:border-0">
                      <div className="w-20 h-20 bg-cream-dark rounded overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-sm font-medium leading-snug">{item.name}</p>
                        {item.options?.size && (
                          <p className="text-xs text-charcoal/50 mt-0.5">Size: {item.options.size}</p>
                        )}
                        {item.options?.inclusion && (
                          <p className="text-xs text-charcoal/50">Inclusion: {item.options.inclusion}</p>
                        )}
                        {item.options?.color && (
                          <p className="text-xs text-charcoal/50">Colour: {item.options.color}</p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 border border-mist">
                            <button
                              onClick={() => updateQty(item.cartId, item.qty - 1)}
                              className="p-1.5 hover:bg-cream-dark transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-body text-sm w-4 text-center">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.cartId, item.qty + 1)}
                              className="p-1.5 hover:bg-cream-dark transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-serif text-sm">£{(item.price * item.qty).toFixed(2)}</span>
                            <button
                              onClick={() => removeItem(item.cartId)}
                              className="text-charcoal/30 hover:text-gold transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-6 border-t border-mist space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-body text-sm tracking-wide uppercase">Total</span>
                  <span className="font-serif text-2xl">£{total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-charcoal/50 text-center">
                  Shipping calculated at checkout. 2-week turnaround.
                </p>
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="btn-gold block text-center w-full"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  className="btn-outline block text-center w-full"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
