import React, { useEffect, useRef, useState } from 'react';
import { Clock, Gift, Truck, Shield, ArrowRight, Zap } from 'lucide-react';

const Offers = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 42,
  });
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

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        if (days < 0) {
          days = 2;
          hours = 14;
          minutes = 35;
          seconds = 42;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: Truck,
      title: 'Free Express Shipping',
      description: 'On all orders over $500 worldwide',
    },
    {
      icon: Shield,
      title: 'Authenticity Guaranteed',
      description: 'Every item verified by our experts',
    },
    {
      icon: Gift,
      title: 'Luxury Gift Wrapping',
      description: 'Complimentary with every purchase',
    },
    {
      icon: Zap,
      title: '24/7 Concierge',
      description: 'Personal shopping assistance',
    },
  ];

  const TimeUnit = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
        <span className="font-serif text-2xl sm:text-3xl font-bold text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-white/60 text-xs mt-2 tracking-wider uppercase">{label}</span>
    </div>
  );

  return (
    <section id="offers" ref={sectionRef} className="py-24 bg-charcoal-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Flash Sale Banner */}
        <div className={`bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 rounded-3xl p-8 sm:p-12 mb-16 relative overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                <Zap size={20} className="text-charcoal-900" />
                <span className="text-charcoal-900 text-sm font-bold tracking-[0.3em] uppercase">Flash Sale</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 mb-3">
                Up to 40% Off
              </h2>
              <p className="text-charcoal-800 text-lg max-w-md">
                Exclusive deals on our most coveted luxury pieces. Limited time only.
              </p>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-4">
              <TimeUnit value={timeLeft.days} label="Days" />
              <span className="text-white/40 text-2xl font-bold -mt-6">:</span>
              <TimeUnit value={timeLeft.hours} label="Hours" />
              <span className="text-white/40 text-2xl font-bold -mt-6">:</span>
              <TimeUnit value={timeLeft.minutes} label="Mins" />
              <span className="text-white/40 text-2xl font-bold -mt-6">:</span>
              <TimeUnit value={timeLeft.seconds} label="Secs" />
            </div>

            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-charcoal-900 text-white px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-charcoal-800 hover:shadow-xl rounded-full whitespace-nowrap"
            >
              Shop Now
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-gold-500/30 transition-all duration-500 hover:bg-white/10 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Icon size={24} className="text-gold-400" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Newsletter */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
              Join the Inner Circle
            </h3>
            <p className="text-white/50 mb-8">
              Subscribe for exclusive access to new arrivals, private sales, and insider events.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/40 focus:outline-none focus:border-gold-500 transition-colors duration-300 text-sm"
              />
              <button className="px-8 py-4 bg-gold-500 text-charcoal-900 font-semibold text-sm tracking-wider uppercase rounded-full hover:bg-gold-400 transition-colors duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;
