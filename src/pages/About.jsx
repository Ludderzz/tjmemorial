import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Award, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

function FadeIn({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <div className="relative py-24 px-6 bg-cream-dark overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #B8966A 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.p
            className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          >
            Our Story
          </motion.p>
          <motion.h1
            className="font-serif text-5xl md:text-7xl font-light text-charcoal leading-tight mb-8"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
          >
            Made with Love,<br /><em className="italic text-gold">Crafted with Care</em>
          </motion.h1>
          <motion.p
            className="font-body text-lg text-charcoal/60 leading-relaxed"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
          >
            TJ Memorial Jewellery was born from a deeply personal place — a desire to help families honour and remember the ones they love most.
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="aspect-[4/5] bg-cream-dark overflow-hidden">
                <img
                  src="https://primary.jwwb.nl/public/h/q/c/temp-twentmchcuwhwhgeyxfd/20260204_174623-high.jpg?enable-io=true&enable=upscale&crop=2%3A1%2Coffset-y56&width=800"
                  alt="TJ Memorial Jewellery workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-8 -right-8 bg-cream border border-mist p-6 shadow-xl max-w-[200px]">
                <p className="font-serif text-3xl text-gold mb-1">100%</p>
                <p className="font-body text-xs tracking-wide text-charcoal/60 uppercase">Handcrafted<br />with Love</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Who I Am</p>
            <h2 className="font-serif text-4xl font-light text-charcoal mb-6">A Personal Promise</h2>
            <div className="w-12 h-px bg-gold mb-8" />
            <div className="space-y-4 font-body text-base text-charcoal/70 leading-relaxed">
              <p>
                I'm Tracy, the maker behind TJ Memorial Jewellery. Based in Clevedon, Somerset, I specialise in creating bespoke memorial jewellery — each piece a unique tribute to someone deeply loved.
              </p>
              <p>
                Having experienced loss myself, I understand how important it is to feel close to those who have passed. That's why I approach every order with genuine compassion and sensitivity, taking the time to create something truly special.
              </p>
              <p>
                I work with ashes, hair, fur, breastmilk, and other inclusions, carefully setting them within beautiful resin and sterling silver. Every piece is made by hand, with a two-week turnaround from the moment I receive your order.
              </p>
              <p>
                Whether you're honouring a person, a beloved pet, or marking a milestone like a new mother's journey, I'm here to create a lasting tribute that you'll treasure forever.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { icon: MapPin, label: 'Location', value: 'Clevedon, Somerset' },
                { icon: Clock, label: 'Turnaround', value: '2 weeks from order' },
                { icon: Award, label: 'Material', value: '925 Sterling Silver' },
                { icon: Heart, label: 'Approach', value: 'Compassionate & personal' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon size={16} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-body text-xs tracking-wide uppercase text-charcoal/40">{label}</p>
                    <p className="font-body text-sm text-charcoal">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-charcoal px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="font-serif text-4xl text-cream font-light">My Values</h2>
            <div className="w-12 h-px bg-gold mx-auto mt-4" />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Compassion First',
                desc: 'Every customer is going through something profound. I approach every order with sensitivity, empathy, and genuine care.',
              },
              {
                title: 'Exceptional Craft',
                desc: 'I take pride in the quality of every piece. Using only 925 sterling silver and high-quality resin, each item is made to last a lifetime.',
              },
              {
                title: 'Truly Bespoke',
                desc: 'No two pieces are the same. Your inclusion, your colour choice, your personalisation — your jewellery is uniquely yours.',
              },
            ].map(({ title, desc }) => (
              <FadeIn key={title} className="text-center">
                <div className="w-10 h-px bg-gold mx-auto mb-6" />
                <h3 className="font-serif text-2xl text-cream font-light mb-4">{title}</h3>
                <p className="font-body text-sm text-cream/50 leading-relaxed">{desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <FadeIn>
          <h2 className="font-serif text-4xl font-light text-charcoal mb-4">Ready to Create Something Beautiful?</h2>
          <p className="font-body text-base text-charcoal/60 mb-8">Browse the collection or get in touch — I'd love to help you create a meaningful tribute.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="btn-gold">Shop the Collection</Link>
            <Link to="/contact" className="btn-outline">Get in Touch</Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
