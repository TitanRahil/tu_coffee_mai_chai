import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
    item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
    return (
        <div className="group cursor-default h-full flex flex-col">
            <div className="relative aspect-square overflow-hidden mb-6 bg-brand-dark rounded-lg">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-white/30 transition-all rounded-lg"></div>
                {item.isSpicy && (
                    <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-bold text-black bg-brand-orange uppercase tracking-wider rounded-sm shadow-lg">
                        Spicy
                    </span>
                )}
            </div>

            <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-brand-orange transition-colors">
                    {item.name}
                </h3>
                <span className="text-brand-orange font-mono font-bold whitespace-nowrap ml-4">{item.price}</span>
            </div>
            <p className="text-sm text-gray-400 flex-grow">{item.description}</p>
        </div>
    );
};

export default MenuCard;
