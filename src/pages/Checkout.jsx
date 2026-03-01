import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, CheckCircle } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export default function Checkout() {
  const { items, total, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', postcode: '', country: 'GB',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    await new Promise(r => setTimeout(r, 1500));
    clearCart();
    setCompleted(true);
  };

  if (items.length === 0 && !completed) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-3xl mb-4">Your basket is empty</h2>
          <Link to="/shop" className="btn-gold">Shop Collection</Link>
        </div>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-6">
        <motion.div className="text-center max-w-md" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-gold" />
          </div>
          <h2 className="font-serif text-4xl text-charcoal mb-4">Order Confirmed</h2>
          <div className="w-12 h-px bg-gold mx-auto mb-6" />
          <p className="font-body text-base text-charcoal/60 leading-relaxed mb-4">
            Thank you for your order. You'll receive a confirmation email shortly with details on how to send your inclusion.
          </p>
          <p className="font-body text-sm text-charcoal/50 mb-10">
            Your piece will be lovingly handcrafted and delivered within 2 weeks of receiving your inclusion.
          </p>
          <Link to="/shop" className="btn-gold">Continue Shopping</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="font-serif text-4xl font-light text-charcoal text-center mb-2 pt-8">Checkout</h1>
        <div className="w-12 h-px bg-gold mx-auto mb-12" />

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {['Your Details', 'Review & Pay'].map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-serif border transition-colors ${step === i + 1 ? 'bg-gold text-cream border-gold' : i + 1 < step ? 'bg-gold/20 text-gold border-gold/30' : 'border-mist text-charcoal/30'}`}>
                  {i + 1}
                </div>
                <span className={`font-body text-sm ${step === i + 1 ? 'text-charcoal' : 'text-charcoal/40'}`}>{s}</span>
              </div>
              {i < 1 && <div className="w-12 h-px bg-mist" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <h2 className="font-serif text-2xl font-light text-charcoal">Contact Details</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {['firstName', 'lastName'].map(field => (
                      <div key={field}>
                        <label className="font-body text-xs tracking-[0.15em] uppercase text-charcoal/50 block mb-2">
                          {field === 'firstName' ? 'First Name' : 'Last Name'} *
                        </label>
                        <input name={field} required value={form[field]} onChange={handleChange}
                          className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors" />
                      </div>
                    ))}
                  </div>
                  {[
                    { name: 'email', label: 'Email Address', type: 'email' },
                    { name: 'phone', label: 'Phone Number', type: 'tel' },
                    { name: 'address', label: 'Street Address' },
                    { name: 'city', label: 'City' },
                    { name: 'postcode', label: 'Postcode' },
                  ].map(({ name, label, type = 'text' }) => (
                    <div key={name}>
                      <label className="font-body text-xs tracking-[0.15em] uppercase text-charcoal/50 block mb-2">{label} *</label>
                      <input name={name} required type={type} value={form[name]} onChange={handleChange}
                        className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors" />
                    </div>
                  ))}
                  <button type="submit" className="btn-gold w-full">Continue to Review</button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <h2 className="font-serif text-2xl font-light text-charcoal">Review & Payment</h2>
                  <div className="bg-cream-dark p-6">
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-4">Shipping to</p>
                    <p className="font-body text-sm text-charcoal">{form.firstName} {form.lastName}</p>
                    <p className="font-body text-sm text-charcoal/70">{form.address}, {form.city}, {form.postcode}</p>
                    <button type="button" onClick={() => setStep(1)} className="font-body text-xs text-gold mt-2 hover:underline">Edit</button>
                  </div>

                  {/* Demo payment */}
                  <div className="border border-mist p-6 space-y-4">
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/50 mb-4">Payment Details</p>
                    <div>
                      <label className="font-body text-xs tracking-[0.15em] uppercase text-charcoal/50 block mb-2">Card Number</label>
                      <input type="text" placeholder="4242 4242 4242 4242" maxLength={19}
                        className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="font-body text-xs tracking-[0.15em] uppercase text-charcoal/50 block mb-2">Expiry</label>
                        <input type="text" placeholder="MM / YY" maxLength={7}
                          className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors" />
                      </div>
                      <div>
                        <label className="font-body text-xs tracking-[0.15em] uppercase text-charcoal/50 block mb-2">CVC</label>
                        <input type="text" placeholder="123" maxLength={4}
                          className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-charcoal/40">
                    <Shield size={14} className="text-gold" />
                    <span className="font-body text-xs">Secure, encrypted checkout. Your details are safe.</span>
                  </div>

                  <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                    Place Order — £{total.toFixed(2)}
                  </button>
                  <p className="font-body text-xs text-charcoal/40 text-center">This is a demo — no real payment will be taken.</p>
                </motion.div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-cream-dark p-6 sticky top-28">
              <h3 className="font-serif text-xl font-light text-charcoal mb-4">Order Summary</h3>
              <div className="w-8 h-px bg-gold mb-6" />
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.cartId} className="flex gap-3">
                    <div className="w-14 h-14 bg-cream overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-xs leading-snug text-charcoal truncate">{item.name}</p>
                      {item.options?.size && <p className="font-body text-xs text-charcoal/50">Size: {item.options.size}</p>}
                      <p className="font-body text-xs text-charcoal/50">Qty: {item.qty}</p>
                    </div>
                    <p className="font-serif text-sm flex-shrink-0">£{(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-mist pt-4 space-y-2">
                <div className="flex justify-between font-body text-sm text-charcoal/60">
                  <span>Subtotal</span><span>£{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-sm text-charcoal/60">
                  <span>Shipping</span><span>Free</span>
                </div>
                <div className="flex justify-between font-serif text-lg text-charcoal pt-2 border-t border-mist">
                  <span>Total</span><span>£{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
