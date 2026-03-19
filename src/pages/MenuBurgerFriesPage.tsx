import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MenuBurgerFriesImg from '../components/imgs/menu_burger_fries.jpg';

const MenuBurgerFriesPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const burgerItems = [
        { name: 'Classic Burger', veg: '79', nonVeg: '99' },
        { name: 'Cheese Burger', veg: '89', nonVeg: '119' },
        { name: 'Cheese Slice Burger', veg: '99', nonVeg: '149' },
        { name: 'Paneer Mix Burger', veg: '129', nonVeg: '149' },
        { name: 'Fried Tandoori', veg: '129', nonVeg: '149' },
        { name: 'TCMC Spl Fried Tandoori', veg: '149', nonVeg: '199' },
    ];

    const friesItems = [
        { name: 'French Fries Salted', half: '79', full: '109' },
        { name: 'French Fries Peri Peri', half: '89', full: '129' },
        { name: 'Cheesy Fries', half: '99', full: '149' },
        { name: 'Chilli Potato', half: '99', full: '149' },
        { name: 'Honey Chilli Potato', half: '149', full: '199' },
    ];

    return (
        <div className="pt-24 min-h-screen bg-brand-dark text-white font-sans">
            <div className="container mx-auto px-6 py-12">
                <Link to="/menu" className="inline-flex items-center text-brand-orange hover:text-white transition-colors mb-8 group">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-6 w-6 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Menu
                </Link>

                <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-12 group border border-white/10">
                    <img
                        src={MenuBurgerFriesImg}
                        alt="Burgers and Fries"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent"></div>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold font-display text-center mb-4">
                    Burgers & <span className="text-brand-orange">Fries</span>
                </h1>
                <div className="flex justify-center mt-8 mb-16">
                    <Link to="/order-now" className="bg-brand-orange text-white px-8 py-3 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-lg active:scale-95 text-sm md:text-base">Order Now</Link>
                </div>

                <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto hidden">
                    Craving something savory? Dive into our signature burgers and crispy fries.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Burger Section */}
                    <div className="bg-white/5 rounded-2xl p-4 md:p-8 border border-white/10 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold font-display text-brand-orange">Burgers</h2>
                            <div className="text-xs text-brand-orange/80 uppercase tracking-widest border border-brand-orange/30 px-3 py-1 rounded-full">Classic Hits</div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 text-brand-orange/80 uppercase text-xs md:text-sm tracking-wider">
                                        <th className="pb-2 md:pb-4 font-medium text-xs md:text-base">Item</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">Veg</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">Non-Veg</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-gray-300">
                                    {burgerItems.map((item, index) => (
                                        <tr key={index} className="group hover:bg-white/5 transition-colors">
                                            <td className="py-2 md:py-4 pr-2 md:pr-4 font-medium text-white group-hover:text-brand-orange transition-colors text-sm md:text-base">{item.name}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.veg}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.nonVeg}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10">
                            <p className="text-sm text-gray-400 italic">
                                <span className="text-brand-orange font-bold mr-2">Add-ons:</span>
                                Cheese Slice / Tikki / Grilled: <span className="font-mono text-white">₹30</span>
                            </p>
                        </div>
                    </div>

                    {/* Fries Section */}
                    <div className="bg-white/5 rounded-2xl p-4 md:p-8 border border-white/10 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold font-display text-brand-orange">Fries</h2>
                            <div className="text-xs text-brand-orange/80 uppercase tracking-widest border border-brand-orange/30 px-3 py-1 rounded-full">Crispy & Loaded</div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 text-brand-orange/80 uppercase text-xs md:text-sm tracking-wider">
                                        <th className="pb-2 md:pb-4 font-medium text-xs md:text-base">Item</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">Half</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">Full</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-gray-300">
                                    {friesItems.map((item, index) => (
                                        <tr key={index} className="group hover:bg-white/5 transition-colors">
                                            <td className="py-2 md:py-4 pr-2 md:pr-4 font-medium text-white group-hover:text-brand-orange transition-colors text-sm md:text-base">{item.name}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.half}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.full}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MenuBurgerFriesPage;
