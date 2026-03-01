import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (product, options = {}) => {
    const { items } = get();
    const id = `${product.id}-${JSON.stringify(options)}`;
    const existing = items.find(i => i.cartId === id);
    if (existing) {
      set({ items: items.map(i => i.cartId === id ? { ...i, qty: i.qty + 1 } : i) });
    } else {
      set({ items: [...items, { ...product, cartId: id, qty: 1, options }] });
    }
    set({ isOpen: true });
  },

  removeItem: (cartId) => {
    set({ items: get().items.filter(i => i.cartId !== cartId) });
  },

  updateQty: (cartId, qty) => {
    if (qty < 1) return get().removeItem(cartId);
    set({ items: get().items.map(i => i.cartId === cartId ? { ...i, qty } : i) });
  },

  clearCart: () => set({ items: [] }),

  setOpen: (isOpen) => set({ isOpen }),

  get total() {
    return get().items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  get count() {
    return get().items.reduce((sum, i) => sum + i.qty, 0);
  },
}));

export const useWishlistStore = create((set, get) => ({
  items: [],

  toggle: (product) => {
    const { items } = get();
    const has = items.find(i => i.id === product.id);
    set({ items: has ? items.filter(i => i.id !== product.id) : [...items, product] });
  },

  has: (id) => get().items.some(i => i.id === id),
}));
