import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    shop: ['New Arrivals', 'Best Sellers', 'Watches', 'Handbags', 'Jewelry', 'Fragrances', 'Sale'],
    company: ['About Us', 'Careers', 'Press', 'Sustainability', 'Affiliates'],
    support: ['Contact Us', 'FAQs', 'Shipping & Returns', 'Size Guide', 'Track Order', 'Gift Cards'],
    legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
  };

  return (
    <footer className="bg-charcoal-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                <span className="text-charcoal-900 font-serif font-bold text-lg">A</span>
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">AURA</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Curating the world's finest luxury goods since 2015. Every piece tells a story of exceptional craftsmanship and timeless elegance.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <MapPin size={16} className="text-gold-500" />
                <span>123 Luxury Avenue, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Phone size={16} className="text-gold-500" />
                <span>+1 (800) 555-AURA</span>
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Mail size={16} className="text-gold-500" />
                <span>concierge@aura.com</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase mb-6 text-gold-400">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 text-sm hover:text-gold-400 transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase mb-6 text-gold-400">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 text-sm hover:text-gold-400 transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase mb-6 text-gold-400">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 text-sm hover:text-gold-400 transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase mb-6 text-gold-400">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 text-sm hover:text-gold-400 transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © 2024 AURA Luxury. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-300">
                <Youtube size={18} />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-gold-500 text-charcoal-900 flex items-center justify-center hover:bg-gold-400 transition-colors duration-300"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
