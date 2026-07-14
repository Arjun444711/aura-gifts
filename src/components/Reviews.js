import React, { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Reviews = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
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

  const reviews = [
    {
      id: 1,
      name: 'Alexandra Sterling',
      role: 'Fashion Editor, Vogue',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      rating: 5,
      text: 'AURA has completely transformed my shopping experience. The attention to detail in every piece is extraordinary. From the packaging to the product itself, everything exudes luxury and sophistication.',
    },
    {
      id: 2,
      name: 'James Wellington',
      role: 'CEO, Wellington Group',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      rating: 5,
      text: 'I have been collecting luxury watches for over two decades, and AURA offers some of the finest timepieces I have ever encountered. Their curation is impeccable, and the customer service is world-class.',
    },
    {
      id: 3,
      name: 'Isabella Romano',
      role: 'Interior Designer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      rating: 5,
      text: 'The jewelry collection at AURA is breathtaking. Each piece feels like a work of art. I have received countless compliments on my diamond eternity necklace. Truly exceptional quality.',
    },
    {
      id: 4,
      name: 'Marcus Chen',
      role: 'Tech Entrepreneur',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
      rating: 5,
      text: 'What sets AURA apart is their commitment to authenticity and their incredible selection. The free express shipping and luxury gift wrapping make every purchase feel like a special occasion.',
    },
  ];

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" ref={sectionRef} className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold-500" />
            <span className="text-gold-600 text-xs tracking-[0.3em] uppercase font-medium">Testimonials</span>
            <div className="w-8 h-[1px] bg-gold-500" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto text-lg">
            Trusted by discerning customers around the world
          </p>
        </div>

        <div className={`relative max-w-4xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-charcoal-900/5 relative">
            <Quote size={48} className="text-gold-200 absolute top-8 right-8" />

            {reviews.map((review, index) => (
              <div
                key={review.id}
                className={`transition-all duration-500 ${index === currentReview ? 'opacity-100 relative' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-gold-500 fill-gold-500" />
                  ))}
                </div>

                <p className="font-serif text-xl sm:text-2xl text-charcoal-800 leading-relaxed mb-8 italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-gold-500/30"
                  />
                  <div>
                    <h4 className="font-semibold text-charcoal-900">{review.name}</h4>
                    <p className="text-charcoal-500 text-sm">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="w-12 h-12 rounded-full border border-charcoal-200 flex items-center justify-center text-charcoal-600 hover:border-gold-500 hover:text-gold-600 transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`transition-all duration-300 ${index === currentReview ? 'w-8 h-2 bg-gold-500 rounded-full' : 'w-2 h-2 bg-charcoal-200 rounded-full hover:bg-charcoal-400'}`}
                />
              ))}
            </div>
            <button
              onClick={nextReview}
              className="w-12 h-12 rounded-full border border-charcoal-200 flex items-center justify-center text-charcoal-600 hover:border-gold-500 hover:text-gold-600 transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
