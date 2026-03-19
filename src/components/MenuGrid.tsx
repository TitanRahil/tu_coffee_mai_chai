import React from 'react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../constants';

const MenuGrid: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-brand-gray relative overflow-hidden scroll-mt-24">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">The Lineup</h2>
            <p className="text-gray-400">No filler. Just flavor.</p>
          </div>
          <div className="hidden md:block w-32 h-1 bg-brand-orange"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {MENU_ITEMS.map((item) => (
            <Link to={`/menu/${item.category}`} key={item.id} className="group cursor-pointer block">
              <div className="relative aspect-square overflow-hidden mb-6 bg-brand-dark rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-white/30 transition-all rounded-lg"></div>
              </div>

              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-brand-orange transition-colors whitespace-pre-line">
                  {item.name}
                </h3>
                <span className="text-brand-orange font-mono font-bold">{item.price}</span>
              </div>
              <p className="text-sm text-gray-400">{item.description}</p>
            </Link>
          ))}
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

export default MenuGrid;