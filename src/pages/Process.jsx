import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Package, Heart, Sparkles, Truck, ChevronDown } from 'lucide-react';
import { useState } from 'react';

function FadeIn({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const faqs = [
  { q: 'How much inclusion do you need?', a: 'A very small amount is needed — roughly a pinch of ashes, a small clipping of hair or fur, or a few millilitres of breastmilk. I will send you guidance after ordering.' },
  { q: 'Is the inclusion safe during posting?', a: 'Yes. I provide clear guidance on how to safely package and post your inclusion. Royal Mail special delivery is recommended.' },
  { q: 'Can I have both visible and invisible ashes?', a: 'Absolutely! When you order, simply let me know your preference. Visible ashes show clearly within the resin, while invisible ashes are blended in for a more subtle look.' },
  { q: 'Can I choose my resin colour?', a: 'Yes — I offer a range of resin colours from pearl white and ocean blue to midnight black and crystal clear. You can also add crushed opal for extra sparkle.' },
  { q: 'What if I want to include ashes from more than one loved one?', a: 'This is possible. Please get in touch before ordering so we can discuss the best way to handle this.' },
  { q: 'Do you work with pet inclusions?', a: 'Yes, absolutely. Pet ashes, fur, and feathers are all welcome. Your beloved companion deserves to be remembered just as much.' },
  { q: 'What happens after my 2 weeks?', a: 'Your completed piece is carefully packaged and sent via tracked delivery. You will receive a shipping notification with your tracking number.' },
  { q: 'Can I return or exchange the jewellery?', a: 'Due to the bespoke nature of memorial jewellery, we are unable to accept returns unless the item arrives damaged or faulty. Please contact me immediately if this occurs.' },
];

export default function Process() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <div className="bg-cream-dark py-20 px-6 text-center">
        <motion.p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Simple & Caring</motion.p>
        <motion.h1 className="font-serif text-5xl md:text-6xl font-light text-charcoal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          How It Works
        </motion.h1>
        <div className="w-16 h-px bg-gold mx-auto mt-6" />
        <motion.p className="font-body text-base text-charcoal/60 mt-6 max-w-xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          Creating your memorial piece is a gentle, guided process. I'm here to support you at every step.
        </motion.p>
      </div>

      {/* Steps */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-20">
            {[
              {
                step: '01',
                icon: Package,
                title: 'Choose & Order',
                desc: 'Browse the collection and select the piece that resonates with you. During checkout, you can specify your preferences — resin colour, visible or invisible ashes, and whether you\'d like crushed opal added. For rings, please select your size.',
                note: 'Not sure? Feel free to contact me first — I\'m happy to help.',
              },
              {
                step: '02',
                icon: Heart,
                title: 'Send Your Inclusion',
                desc: 'After placing your order, you will receive detailed instructions on how to safely package and send your inclusion — whether that\'s ashes, hair, fur, or breastmilk. I recommend using Royal Mail Special Delivery for peace of mind.',
                note: 'Only a small amount is needed. Every inclusion is handled with the utmost care and respect.',
              },
              {
                step: '03',
                icon: Sparkles,
                title: 'Handcrafted Just for You',
                desc: 'Once I receive your inclusion, the two-week crafting process begins. I carefully prepare your chosen material and hand-set it within the resin and sterling silver setting. Each piece is made individually — never mass produced.',
                note: 'You\'ll receive a message when your piece is being worked on.',
              },
              {
                step: '04',
                icon: Truck,
                title: 'Delivered with Care',
                desc: 'Your finished piece is beautifully packaged and sent to you via tracked delivery. You\'ll receive a notification with tracking details so you know exactly when to expect your precious keepsake.',
                note: 'All orders are sent in gift-ready packaging, perfect for gifting to a loved one.',
              },
            ].map(({ step, icon: Icon, title, desc, note }, i) => (
              <FadeIn key={step} delay={i * 0.1}>
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
                        <Icon size={18} className="text-gold" />
                      </div>
                      <span className="font-serif text-5xl text-mist font-light">{step}</span>
                    </div>
                    <h3 className="font-serif text-3xl font-light text-charcoal mb-4">{title}</h3>
                    <p className="font-body text-base text-charcoal/70 leading-relaxed mb-4">{desc}</p>
                    <p className="font-body text-sm text-gold italic">{note}</p>
                  </div>
                  <div className={`bg-cream-dark aspect-video flex items-center justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-full border-2 border-gold/30 flex items-center justify-center mx-auto mb-4">
                        <Icon size={32} className="text-gold/50" />
                      </div>
                      <p className="font-serif text-lg text-charcoal/30">Step {step}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Resin Colours */}
      <section className="py-16 bg-cream-dark px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl font-light text-charcoal mb-4">Colour Choices</h2>
            <div className="w-12 h-px bg-gold mx-auto mb-8" />
            <p className="font-body text-base text-charcoal/60 mb-10 leading-relaxed">
              Choose from a range of beautiful resin colours. Each can be used alone or combined with crushed opal for extra sparkle.
              You can also specify whether you'd like your ashes to be visible or blended invisibly within the resin.
            </p>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4 justify-center">
              {[
                { label: 'Pearl White', color: '#F5F0E8' },
                { label: 'Ocean Blue', color: '#7EA8C4' },
                { label: 'Blush Pink', color: '#E8B4B8' },
                { label: 'Lavender', color: '#9B8BBD' },
                { label: 'Forest Green', color: '#6B9B7A' },
                { label: 'Crystal Clear', color: '#E8F4F8' },
                { label: 'Midnight', color: '#2C2C2C' },
                { label: 'Teal', color: '#4A9B8E' },
              ].map(({ label, color }) => (
                <div key={label} className="text-center">
                  <div
                    className="w-12 h-12 rounded-full mx-auto mb-2 shadow-md"
                    style={{ backgroundColor: color, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)' }}
                  />
                  <p className="font-body text-[10px] text-charcoal/60">{label}</p>
                </div>
              ))}
            </div>
            <p className="font-body text-sm text-charcoal/50 mt-8 italic">
              Select your colour when ordering, or message me to discuss custom options.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="font-serif text-4xl font-light text-charcoal">Frequently Asked Questions</h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </FadeIn>
          <div className="divide-y divide-mist">
            {faqs.map(({ q, a }) => (
              <div key={q} className="py-4">
                <button
                  onClick={() => setOpenFaq(openFaq === q ? null : q)}
                  className="w-full flex items-start justify-between gap-4 text-left"
                >
                  <span className="font-body text-base text-charcoal">{q}</span>
                  <ChevronDown size={16} className={`text-gold flex-shrink-0 mt-1 transition-transform ${openFaq === q ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === q && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="font-body text-sm text-charcoal/60 leading-relaxed mt-3"
                  >
                    {a}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal px-6 text-center">
        <FadeIn>
          <h2 className="font-serif text-4xl text-cream font-light mb-4">Ready to Begin?</h2>
          <p className="font-body text-sm text-cream/60 mb-8">Browse the collection and create a piece that will be treasured forever.</p>
          <Link to="/shop" className="btn-gold">Shop the Collection</Link>
        </FadeIn>
      </section>
    </div>
  );
}
