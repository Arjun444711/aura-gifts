import React, { useEffect, useRef, useState } from 'react';
import { Watch, ShoppingBag, Gem, Glasses, Sparkles, Shirt, ArrowRight } from 'lucide-react';

const Categories = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    {
      name: 'Watches',
      description: 'Precision timepieces',
      icon: Watch,
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
      count: '128 Products',
      color: 'from-amber-900/80 to-charcoal-900/80',
    },
    {
      name: 'Handbags',
      description: 'Artisan leather goods',
      icon: ShoppingBag,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
      count: '86 Products',
      color: 'from-rose-900/80 to-charcoal-900/80',
    },
    {
      name: 'Jewelry',
      description: 'Fine gold & diamonds',
      icon: Gem,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
      count: '204 Products',
      color: 'from-yellow-900/80 to-charcoal-900/80',
    },
    {
      name: 'Sunglasses',
      description: 'Designer eyewear',
      icon: Glasses,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      count: '64 Products',
      color: 'from-slate-800/80 to-charcoal-900/80',
    },
    {
      name: 'Fragrances',
      description: 'Luxury perfumes',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
      count: '52 Products',
      color: 'from-purple-900/80 to-charcoal-900/80',
    },
    {
      name: 'Apparel',
      description: 'Haute couture',
      icon: Shirt,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
      count: '312 Products',
      color: 'from-emerald-900/80 to-charcoal-900/80',
    },
  ];

  return (
    <section id="categories" ref={sectionRef} className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold-500" />
            <span className="text-gold-600 text-xs tracking-[0.3em] uppercase font-medium">Curated Selection</span>
            <div className="w-8 h-[1px] bg-gold-500" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto text-lg">
            Explore our meticulously curated collections, each representing the pinnacle of luxury craftsmanship
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <a
                key={category.name}
                href="#products"
                className={`group relative h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} transition-opacity duration-500`} />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform transition-all duration-500 group-hover:-translate-y-2">
                    <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors duration-300">
                      <Icon size={24} className="text-gold-400" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-1">{category.name}</h3>
                    <p className="text-white/70 text-sm mb-2">{category.description}</p>
                    <p className="text-gold-400 text-xs tracking-wider uppercase">{category.count}</p>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                    <ArrowRight size={18} className="text-white" />
                  </div>
                </div>

                {/* Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-500/30 rounded-2xl transition-colors duration-500" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
