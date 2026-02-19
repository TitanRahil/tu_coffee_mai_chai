import React from 'react';
import { Link } from 'react-router-dom';

import HeroBg from './imgs/tkmc-hero.jpg';
import HeroLogo from './imgs/hero-logo.png';

const Hero: React.FC = () => {


  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HeroBg}
          alt="Tu Coffee Mai Chai Background"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full mx-auto">
        {/* Logo */}
        <div className="mb-2 w-72 md:w-96">
          <img
            src={HeroLogo}
            alt="Tu Coffee Mai Chai Logo"
            className="w-full h-auto object-contain drop-shadow-xl"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif font-bold mb-4 drop-shadow-lg uppercase tracking-wider md:whitespace-nowrap" style={{ color: '#FFD700' }}>
          Tu Coffee <br className="md:hidden" /> Mai Chai
        </h1>

        {/* Slogan */}
        <p className="text-white text-sm md:text-lg font-light tracking-wider mb-8 drop-shadow-md">
          Experience the art of coffee.
        </p>

        {/* CTA Button */}
        <Link
          to="/menu"
          className="px-8 py-3 bg-orange-500 text-white font-bold uppercase tracking-widest hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 rounded-sm shadow-lg"
        >
          Explore Menu
        </Link>
      </div>


    </section>
  );
};

export default Hero;