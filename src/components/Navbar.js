import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X, Heart } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount] = useState(3);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#categories' },
    { name: 'New Arrivals', href: '#products' },
    { name: 'Offers', href: '#offers' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Brands', href: '#brands' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className={`w-full bg-charcoal-900 text-white text-xs py-2 px-4 text-center transition-all duration-500 ${isScrolled ? 'hidden' : 'block'}`}>
        <span className="tracking-widest uppercase">Free Express Shipping on Orders Over $500 | Worldwide Delivery</span>
      </div>

      {/* Main Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-charcoal-900/95 backdrop-blur-xl shadow-2xl py-3'
            : 'bg-transparent py-5'
        }`}
        style={{ top: isScrolled ? 0 : '32px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className={`w-10 h-10 rounded-full gold-gradient flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                <span className="text-charcoal-900 font-serif font-bold text-lg">A</span>
              </div>
              <span className={`font-serif text-2xl font-bold tracking-wider transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-charcoal-900'}`}>
                AURA
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:text-gold-500 relative group ${
                    isScrolled ? 'text-white/80 hover:text-gold-400' : 'text-charcoal-700 hover:text-gold-600'
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button className={`p-2 rounded-full transition-all duration-300 hover:bg-gold-500/10 ${isScrolled ? 'text-white/80 hover:text-gold-400' : 'text-charcoal-700 hover:text-gold-600'}`}>
                <Search size={20} strokeWidth={1.5} />
              </button>
              <button className={`p-2 rounded-full transition-all duration-300 hover:bg-gold-500/10 hidden sm:block ${isScrolled ? 'text-white/80 hover:text-gold-400' : 'text-charcoal-700 hover:text-gold-600'}`}>
                <Heart size={20} strokeWidth={1.5} />
              </button>
              <button className={`p-2 rounded-full transition-all duration-300 hover:bg-gold-500/10 hidden sm:block ${isScrolled ? 'text-white/80 hover:text-gold-400' : 'text-charcoal-700 hover:text-gold-600'}`}>
                <User size={20} strokeWidth={1.5} />
              </button>
              <button className={`p-2 rounded-full transition-all duration-300 hover:bg-gold-500/10 relative ${isScrolled ? 'text-white/80 hover:text-gold-400' : 'text-charcoal-700 hover:text-gold-600'}`}>
                <ShoppingBag size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-charcoal-900 text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                className={`lg:hidden p-2 rounded-full transition-all duration-300 ${isScrolled ? 'text-white' : 'text-charcoal-900'}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-charcoal-900/98 backdrop-blur-xl transition-all duration-500 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-white/80 text-sm font-medium tracking-widest uppercase py-2 hover:text-gold-400 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
