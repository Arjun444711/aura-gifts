import React, { useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';

const Brands = () => {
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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const brands = [
    { name: 'ROLEX', country: 'Switzerland' },
    { name: 'HERMÈS', country: 'France' },
    { name: 'CARTIER', country: 'France' },
    { name: 'CHANEL', country: 'France' },
    { name: 'LOUIS VUITTON', country: 'France' },
    { name: 'TIFFANY & CO.', country: 'USA' },
    { name: 'BVLGARI', country: 'Italy' },
    { name: 'GUCCI', country: 'Italy' },
  ];

  return (
    <section id="brands" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold-500" />
            <span className="text-gold-600 text-xs tracking-[0.3em] uppercase font-medium">Partners</span>
            <div className="w-8 h-[1px] bg-gold-500" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal-900 mb-4">
            Luxury Brands
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto text-lg">
            We partner with the world's most prestigious luxury houses
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className={`group flex flex-col items-center justify-center p-8 rounded-2xl border border-charcoal-100 hover:border-gold-500/30 hover:bg-cream transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-charcoal-100 flex items-center justify-center mb-4 group-hover:bg-gold-500/10 transition-colors duration-300">
                <Award size={28} className="text-charcoal-400 group-hover:text-gold-500 transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal-900 tracking-wider text-center group-hover:text-gold-700 transition-colors duration-300">
                {brand.name}
              </h3>
              <p className="text-charcoal-400 text-xs mt-1 tracking-wider uppercase">{brand.country}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
