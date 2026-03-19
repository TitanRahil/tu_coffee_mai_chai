import React from 'react';
import { Icons } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-display font-bold text-white mb-2">Tu Coffee Mai Chai</h2>
          <p className="text-gray-500 text-sm">© 2024 Tu Coffee Mai Chai. Tughlakabad Ext, New Delhi.</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://www.instagram.com/tucoffeemaichai.cafe?igsh=eDN4b2RmaXlxZWlx" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-orange transition-colors">
            <Icons.Instagram />
          </a>
          <a href="tel:+917042011014" className="text-gray-400 hover:text-brand-orange transition-colors group flex items-center gap-2 text-sm font-bold uppercase">
            <span>Call: 70420 11014</span>
          </a>
          <a href="https://wa.me/917042011014" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-orange transition-colors group flex items-center gap-2 text-sm font-bold uppercase">
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;