import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Offers from './components/Offers';
import Reviews from './components/Reviews';
import Brands from './components/Brands';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Offers />
      <Reviews />
      <Brands />
      <Footer />
    </div>
  );
}

export default App;
