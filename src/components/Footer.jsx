import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <p className="font-serif text-2xl text-cream font-light tracking-[0.1em]">TJ Memorial</p>
              <p className="font-body text-xs tracking-[0.3em] text-gold uppercase mt-0.5">Jewellery</p>
            </div>
            <p className="font-body text-sm leading-relaxed text-cream/60">
              Handcrafted memorial jewellery made with compassion and exceptional care.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://facebook.com" className="text-cream/40 hover:text-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" className="text-cream/40 hover:text-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="mailto:info@tjmemorialjewellery.co.uk" className="text-cream/40 hover:text-gold transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-4">Shop</h4>
            <ul className="space-y-2">
              {['Pendants', 'Rings', 'Bracelets & Charms', 'All Pieces'].map(item => (
                <li key={item}>
                  <Link to="/shop" className="font-body text-sm text-cream/60 hover:text-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-4">Information</h4>
            <ul className="space-y-2">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Our Process', to: '/process' },
                { label: 'FAQs', to: '/process' },
                { label: 'Contact', to: '/contact' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.to} className="font-body text-sm text-cream/60 hover:text-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-4">Get In Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-cream/60">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                Clevedon, Somerset, United Kingdom
              </li>
              <li className="flex items-start gap-2 text-sm text-cream/60">
                <Clock size={14} className="text-gold mt-0.5 flex-shrink-0" />
                2-week turnaround from order
              </li>
              <li className="flex items-start gap-2 text-sm text-cream/60">
                <Mail size={14} className="text-gold mt-0.5 flex-shrink-0" />
                info@tjmemorialjewellery.co.uk
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream/30">
            © 2026 TJ Memorial Jewellery. All rights reserved.
          </p>
          <p className="font-body text-xs text-cream/30">
            Crafted with care in Somerset, England
          </p>
        </div>
      </div>
    </footer>
  );
}
