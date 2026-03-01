import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Facebook, Instagram, MessageCircle, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <div className="bg-cream-dark py-20 px-6 text-center">
        <motion.p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          I'm Here for You
        </motion.p>
        <motion.h1 className="font-serif text-5xl md:text-6xl font-light text-charcoal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          Get in Touch
        </motion.h1>
        <div className="w-16 h-px bg-gold mx-auto mt-6" />
        <motion.p className="font-body text-base text-charcoal/60 mt-6 max-w-xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          Whether you have a question, want to discuss a custom order, or simply need some guidance — please don't hesitate to reach out.
        </motion.p>
      </div>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Info */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <h2 className="font-serif text-3xl font-light text-charcoal mb-6">Contact Details</h2>
              <div className="w-10 h-px bg-gold mb-8" />
            </div>

            {[
              {
                icon: Mail,
                title: 'Email',
                value: 'info@tjmemorialjewellery.co.uk',
                href: 'mailto:info@tjmemorialjewellery.co.uk',
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'Clevedon, Somerset\nUnited Kingdom',
              },
              {
                icon: Clock,
                title: 'Turnaround',
                value: '2 weeks from receiving your order & inclusion',
              },
            ].map(({ icon: Icon, title, value, href }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-gold" />
                </div>
                <div>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-1">{title}</p>
                  {href ? (
                    <a href={href} className="font-body text-sm text-charcoal hover:text-gold transition-colors whitespace-pre-line">
                      {value}
                    </a>
                  ) : (
                    <p className="font-body text-sm text-charcoal whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div>
              <p className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-4">Social & Messaging</p>
              <div className="flex gap-4">
                <a href="https://facebook.com" className="flex items-center gap-2 text-sm font-body text-charcoal hover:text-gold transition-colors">
                  <Facebook size={16} /> Facebook
                </a>
                <a href="https://instagram.com" className="flex items-center gap-2 text-sm font-body text-charcoal hover:text-gold transition-colors">
                  <Instagram size={16} /> Instagram
                </a>
                <a href="https://wa.me/44" className="flex items-center gap-2 text-sm font-body text-charcoal hover:text-gold transition-colors">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-cream-dark p-6 border-l-2 border-gold">
              <p className="font-serif text-sm italic text-charcoal/70 leading-relaxed">
                "I understand that you may be going through a difficult time. Please know that every enquiry is handled with the utmost care and sensitivity."
              </p>
              <p className="font-body text-xs text-gold mt-3">— Tracy, TJ Memorial Jewellery</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                  <CheckCircle size={32} className="text-gold" />
                </div>
                <h3 className="font-serif text-3xl text-charcoal mb-4">Message Received</h3>
                <p className="font-body text-base text-charcoal/60 max-w-md leading-relaxed">
                  Thank you for reaching out. I'll get back to you as soon as possible — usually within 24–48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/50 block mb-2">Name *</label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/50 block mb-2">Email *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/50 block mb-2">Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors"
                    placeholder="How can I help you?"
                  />
                </div>
                <div>
                  <label className="font-body text-xs tracking-[0.2em] uppercase text-charcoal/50 block mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border border-mist bg-transparent px-4 py-3 font-body text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Please share what you have in mind..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : 'Send Message'}
                </button>
                <p className="font-body text-xs text-charcoal/40 text-center">
                  Your details are kept private and never shared with third parties.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
