import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Timeless Elegance',
      subtitle: 'Discover Our New Collection',
      description: 'Experience the epitome of luxury with our curated selection of premium timepieces, handcrafted with precision and passion.',
      cta: 'Explore Collection',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1920&q=80',
      accent: 'watches',
    },
    {
      id: 2,
      title: 'Artisan Leather',
      subtitle: 'Handcrafted Perfection',
      description: 'Each piece tells a story of meticulous craftsmanship, using only the finest Italian leather and traditional techniques.',
      cta: 'Shop Handbags',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1920&q=80',
      accent: 'handbags',
    },
    {
      id: 3,
      title: 'Golden Radiance',
      subtitle: 'Luxury Jewelry Collection',
      description: 'Adorn yourself with exquisite pieces that capture the light and elevate every moment into a celebration of beauty.',
      cta: 'View Jewelry',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80',
      accent: 'jewelry',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal-900">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/90 via-charcoal-900/50 to-transparent z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`transition-all duration-700 ${
                  index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8 absolute'
                }`}
              >
                {index === currentSlide && (
                  <>
                    <div className="flex items-center gap-2 mb-6 animate-fade-in-up">
                      <div className="w-12 h-[1px] bg-gold-500" />
                      <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-medium">
                        {slide.subtitle}
                      </span>
                    </div>

                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up animate-delay-100">
                      {slide.title}
                    </h1>

                    <p className="text-white/70 text-lg mb-8 max-w-lg leading-relaxed animate-fade-in-up animate-delay-200">
                      {slide.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 animate-fade-in-up animate-delay-300">
                      <a
                        href="#products"
                        className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-charcoal-900 px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25"
                      >
                        {slide.cta}
                        <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                      <a
                        href="#categories"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-gold-400 text-sm font-medium tracking-wider uppercase transition-colors duration-300 border border-white/20 hover:border-gold-400 px-8 py-4"
                      >
                        Learn More
                      </a>
                    </div>

                    {/* Rating */}
                    <div className="mt-12 flex items-center gap-4 animate-fade-in-up animate-delay-400">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} className="text-gold-400 fill-gold-400" />
                        ))}
                      </div>
                      <span className="text-white/60 text-sm">Trusted by 50,000+ customers worldwide</span>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-400 transition-all duration-300"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-500 ${
                index === currentSlide
                  ? 'w-10 h-1 bg-gold-500'
                  : 'w-4 h-1 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-400 transition-all duration-300"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-12 right-8 z-20 hidden lg:block">
        <div className="text-white/40 font-serif text-sm">
          <span className="text-gold-400 text-2xl font-bold">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="mx-2">/</span>
          <span>{String(slides.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
