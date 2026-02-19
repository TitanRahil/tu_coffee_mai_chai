import React from 'react';
import { Link } from 'react-router-dom';
import { SIGNATURE_PICKS } from '../constants';

const SignaturePicks: React.FC = () => {
  const [shake, fries, burger] = SIGNATURE_PICKS;

  const renderCard = (item: typeof shake, className: string, isTall: boolean = false) => (
    <div
      key={item.id}
      className={`relative group overflow-hidden border border-white/5 bg-brand-gray/50 ${className} hover:shadow-[0_0_30px_rgba(255,77,0,0.2)] transition-all duration-500`}
    >
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />

      {/* Dynamic Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t ${isTall ? 'from-black via-black/40' : 'from-black via-black/60'} to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80`}></div>

      <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex justify-between items-end mb-2">
          <div>
            {item.isSpicy && (
              <span className="inline-block px-2 py-0.5 mb-2 text-[10px] font-bold text-black bg-brand-orange uppercase tracking-wider rounded-sm">Spicy</span>
            )}
            <h3 className={`${isTall ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'} font-bold text-white leading-none font-display mb-2`}>{item.name}</h3>
          </div>
          <span className="text-2xl font-bold text-brand-orange mb-1">{item.price}</span>
        </div>

        <p className={`text-gray-300 font-light tracking-wide ${isTall ? 'text-base md:text-lg line-clamp-4' : 'text-sm line-clamp-2'} mb-4`}>
          {item.description}
        </p>

        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          <span className="text-xs uppercase tracking-[0.2em] text-white font-bold">Details</span>
          <div className="h-[1px] w-8 bg-brand-orange"></div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-orange uppercase tracking-widest font-bold text-sm">Chef's Selection</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 font-display">Signature Picks</h2>
        </div>

        {/* Desktop: Asymmetrical Grid / Mobile: Stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[700px]">

          {/* Left Column - Tall Item (Shake) */}
          <div className="lg:col-span-5 h-[500px] lg:h-full">
            {renderCard(shake, "h-full w-full rounded-2xl", true)}
          </div>

          {/* Right Column - Stacked Items (Fries & Burger) */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            {renderCard(fries, "flex-1 rounded-2xl min-h-[300px]")}
            {renderCard(burger, "flex-1 rounded-2xl min-h-[300px]")}
          </div>

        </div>

        <div className="mt-16 text-center">
          <Link
            to="/menu"
            className="inline-block px-10 py-4 bg-transparent border-2 border-brand-orange text-brand-orange font-bold uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all duration-300"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SignaturePicks;