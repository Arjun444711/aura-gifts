import React, { useEffect, useRef, useState } from 'react';
import { Heart, ShoppingBag, Star, Eye, ArrowRight } from 'lucide-react';

const FeaturedProducts = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [wishlist, setWishlist] = useState(new Set());
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const tabs = [
    { id: 'all', label: 'All Products' },
    { id: 'watches', label: 'Watches' },
    { id: 'handbags', label: 'Handbags' },
    { id: 'jewelry', label: 'Jewelry' },
    { id: 'fragrances', label: 'Fragrances' },
  ];

  const products = [
    {
      id: 1,
      name: 'Royal Chronograph Elite',
      category: 'watches',
      price: 12500,
      originalPrice: 15000,
      rating: 4.9,
      reviews: 128,
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&q=80',
      badge: 'Bestseller',
      isNew: false,
    },
    {
      id: 2,
      name: 'Heritage Leather Tote',
      category: 'handbags',
      price: 3200,
      originalPrice: null,
      rating: 4.8,
      reviews: 96,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80',
      badge: null,
      isNew: true,
    },
    {
      id: 3,
      name: 'Diamond Eternity Necklace',
      category: 'jewelry',
      price: 18500,
      originalPrice: 22000,
      rating: 5.0,
      reviews: 64,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80',
      badge: 'Limited',
      isNew: false,
    },
    {
      id: 4,
      name: 'Midnight Oud Parfum',
      category: 'fragrances',
      price: 450,
      originalPrice: 580,
      rating: 4.7,
      reviews: 312,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&q=80',
      badge: null,
      isNew: true,
    },
    {
      id: 5,
      name: 'Classic Aviator Shades',
      category: 'watches',
      price: 890,
      originalPrice: null,
      rating: 4.6,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80',
      badge: null,
      isNew: false,
    },
    {
      id: 6,
      name: 'Rose Gold Bangle Set',
      category: 'jewelry',
      price: 4200,
      originalPrice: 5100,
      rating: 4.9,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80',
      badge: 'Popular',
      isNew: false,
    },
    {
      id: 7,
      name: 'Velvet Evening Clutch',
      category: 'handbags',
      price: 1800,
      originalPrice: null,
      rating: 4.5,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80',
      badge: null,
      isNew: true,
    },
    {
      id: 8,
      name: 'Imperial Silk Scarf',
      category: 'fragrances',
      price: 650,
      originalPrice: 800,
      rating: 4.8,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&q=80',
      badge: 'Sale',
      isNew: false,
    },
  ];

  const filteredProducts = activeTab === 'all' 
    ? products 
    : products.filter(p => p.category === activeTab);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="products" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold-500" />
            <span className="text-gold-600 text-xs tracking-[0.3em] uppercase font-medium">Exclusive Selection</span>
            <div className="w-8 h-[1px] bg-gold-500" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal-900 mb-4">
            Featured Products
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto text-lg">
            Handpicked pieces that define luxury and sophistication
          </p>
        </div>

        {/* Tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 text-sm font-medium tracking-wider uppercase transition-all duration-300 rounded-full ${
                activeTab === tab.id
                  ? 'bg-charcoal-900 text-white shadow-lg'
                  : 'bg-cream text-charcoal-600 hover:bg-charcoal-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group relative bg-cream rounded-2xl overflow-hidden hover-lift transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index % 4) * 100 + 300}ms` }}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-charcoal-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.badge && (
                    <span className="bg-gold-500 text-charcoal-900 text-xs font-bold px-3 py-1.5 rounded-full tracking-wider uppercase">
                      {product.badge}
                    </span>
                  )}
                  {product.isNew && (
                    <span className="bg-charcoal-900 text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-wider uppercase">
                      New
                    </span>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                      wishlist.has(product.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white text-charcoal-700 hover:bg-gold-500 hover:text-white'
                    }`}
                  >
                    <Heart size={18} fill={wishlist.has(product.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white text-charcoal-700 flex items-center justify-center hover:bg-charcoal-900 hover:text-white transition-all duration-300 shadow-lg">
                    <Eye size={18} />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <button className="w-full bg-charcoal-900 text-white py-3 text-sm font-semibold tracking-wider uppercase hover:bg-gold-500 hover:text-charcoal-900 transition-colors duration-300 flex items-center justify-center gap-2 rounded-xl">
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-charcoal-200'}
                    />
                  ))}
                  <span className="text-charcoal-400 text-xs ml-1">({product.reviews})</span>
                </div>

                <h3 className="font-serif text-lg font-semibold text-charcoal-900 mb-2 group-hover:text-gold-700 transition-colors duration-300 line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-charcoal-900">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-charcoal-400 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className={`text-center mt-14 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="#"
            className="inline-flex items-center gap-3 bg-charcoal-900 text-white px-10 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-gold-500 hover:text-charcoal-900 hover:shadow-xl hover:shadow-gold-500/20 rounded-full"
          >
            View All Products
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
