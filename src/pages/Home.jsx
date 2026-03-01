import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Star, Shield, Clock, Heart } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

function AnimatedSection({ children, className = '' }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featured = products.slice(0, 8);
  const pendants = products.filter(p => p.category === 'pendants').slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background - warm gradient with subtle pattern */}
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5ECD8] via-[#EFE0C8] to-[#E8D4B8]" />
          {/* Decorative circles */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-gold/8 blur-3xl" />
          {/* Fine grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(#B8966A 1px, transparent 1px), linear-gradient(90deg, #B8966A 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </motion.div>

        {/* Floating ring decoration */}
        <motion.div
          className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden lg:block"
          style={{ y: useTransform(scrollYProgress, [0, 1], ['0px', '-60px']) }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="relative">
            <div className="w-80 h-80 rounded-full border border-gold/20 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full border border-gold/30 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gold/5 flex items-center justify-center">
                  <img
                    src="https://primary.jwwb.nl/public/h/q/c/temp-twentmchcuwhwhgeyxfd/fb_img_1767879490260-high.jpg?enable-io=true&fit=bounds&width=300&height=300"
                    alt="Memorial ring"
                    className="w-36 h-36 object-cover rounded-full shadow-xl"
                  />
                </div>
              </div>
            </div>
            {/* Orbiting dot */}
            <motion.div
              className="absolute top-4 left-1/2 w-3 h-3 rounded-full bg-gold -translate-x-1/2"
              animate={{ rotate: 360 }}
              style={{ transformOrigin: '0 136px' }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-3xl mx-auto"
        >
          <motion.p
            className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Handcrafted Memorial Jewellery
          </motion.p>

          <motion.h1
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.05] mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Keep Them
            <br />
            <em className="text-gold italic">Close</em> to
            <br />
            Your Heart
          </motion.h1>

          <motion.p
            className="font-body text-lg md:text-xl text-charcoal/60 max-w-xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Each piece is lovingly handcrafted in Somerset, preserving your most precious inclusions — ashes, hair, fur, and breastmilk — in beautiful 925 sterling silver.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Link to="/shop" className="btn-gold inline-flex items-center gap-2">
              Explore Collection <ArrowRight size={14} />
            </Link>
            <Link to="/process" className="btn-outline inline-flex items-center gap-2">
              How It Works
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-charcoal/40">Scroll</span>
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-charcoal text-cream py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Heart, text: 'Made with Compassion' },
              { icon: Shield, text: '925 Sterling Silver' },
              { icon: Clock, text: '2-Week Turnaround' },
              { icon: Star, text: 'Bespoke & Personal' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <Icon size={16} className="text-gold flex-shrink-0" />
                <span className="font-body text-sm tracking-wide text-cream/70">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3">Our Collection</p>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-charcoal">Featured Pieces</h2>
            <div className="w-16 h-px bg-gold mx-auto mt-6" />
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-14">
            <Link to="/shop" className="btn-outline inline-flex items-center gap-2">
              View All Pieces <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CATEGORIES BANNER */}
      <section className="py-16 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Pendants',
                desc: 'Keep your loved one close to your heart',
                img: 'https://primary.jwwb.nl/public/h/q/c/temp-twentmchcuwhwhgeyxfd/fb_img_1767873454653-high-17dj1r.jpg?enable-io=true&fit=bounds&width=600&height=600',
                filter: 'pendants',
              },
              {
                title: 'Rings',
                desc: 'A constant, comforting reminder',
                img: 'https://primary.jwwb.nl/public/h/q/c/temp-twentmchcuwhwhgeyxfd/fb_img_1767879490260-high.jpg?enable-io=true&fit=bounds&width=600&height=600',
                filter: 'rings',
              },
              {
                title: 'Bracelets & Charms',
                desc: 'Wear your remembrance every day',
                img: 'https://primary.jwwb.nl/public/h/q/c/temp-twentmchcuwhwhgeyxfd/fb_img_1768123472665-high-40tazu.jpg?enable-io=true&fit=bounds&width=600&height=600',
                filter: 'bracelets',
              },
            ].map(({ title, desc, img, filter }, i) => (
              <AnimatedSection key={title}>
                <Link
                  to={`/shop?category=${filter}`}
                  className="group relative overflow-hidden block aspect-[3/4]"
                >
                  <img
                    src={img}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="font-serif text-3xl text-cream font-light mb-1">{title}</h3>
                    <p className="font-body text-sm text-cream/70 mb-4">{desc}</p>
                    <span className="font-body text-xs tracking-[0.2em] uppercase text-gold border-b border-gold pb-0.5">
                      Shop Now
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS STRIP */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3">Simple Process</p>
            <h2 className="font-serif text-5xl font-light text-charcoal">How It Works</h2>
            <div className="w-16 h-px bg-gold mx-auto mt-6" />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
            {[
              { step: '01', title: 'Choose Your Piece', desc: 'Browse our collection and select the jewellery that speaks to you.' },
              { step: '02', title: 'Place Your Order', desc: 'Order online, then send your inclusion via secure post.' },
              { step: '03', title: 'Handcrafted', desc: 'Your piece is lovingly made by hand over two weeks.' },
              { step: '04', title: 'Delivered to You', desc: 'Your meaningful keepsake arrives beautifully packaged.' },
            ].map(({ step, title, desc }, i) => (
              <AnimatedSection key={step} className="text-center relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-6 left-[60%] right-0 h-px border-t border-dashed border-gold/30" />
                )}
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center mx-auto mb-4">
                  <span className="font-serif text-sm text-gold">{step}</span>
                </div>
                <h3 className="font-serif text-lg mb-2">{title}</h3>
                <p className="font-body text-sm text-charcoal/60 leading-relaxed">{desc}</p>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/process" className="btn-outline inline-flex items-center gap-2">
              Learn More <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-gold fill-gold" />
              ))}
            </div>
            <blockquote className="font-serif text-2xl md:text-3xl text-cream font-light leading-relaxed italic mb-8">
              "I can't begin to express how beautiful my pendant is. Knowing my mum is with me every day brings me so much comfort. Thank you from the bottom of my heart."
            </blockquote>
            <p className="font-body text-sm tracking-[0.2em] uppercase text-gold">— Sarah M., Verified Customer</p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-cream-dark">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-3">Ready to begin?</p>
            <h2 className="font-serif text-5xl font-light text-charcoal mb-6">Create Your<br /><em className="italic text-gold">Lasting Tribute</em></h2>
            <p className="font-body text-base text-charcoal/60 mb-10 leading-relaxed">
              Every piece is unique, made with love and care. Start your journey and let me help you honour the ones you hold dear.
            </p>
            <Link to="/shop" className="btn-gold inline-flex items-center gap-2">
              Shop the Collection <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
