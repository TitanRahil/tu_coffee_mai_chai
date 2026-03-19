import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MenuPizzaImg from '../components/imgs/menu_pizza.jpg';

const MenuPizzaPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const vegPizzas = [
        { name: 'Margherita Cheese Pizza', r: '99', m: '199', l: '249' },
        { name: 'Sweet Corn Cheese Pizza', r: '99', m: '199', l: '249' },
        { name: 'Onion / Tomato / Capsicum', r: '99', m: '199', l: '249' },
        { name: 'Spicy Veg Pizza', r: '129', m: '199', l: '249' },
        { name: 'Mix Veg Pizza', r: '139', m: '199', l: '249' },
        { name: 'Farm House Pizza', r: '149', m: '199', l: '249' },
        { name: 'Paneer Makhani Pizza', r: '179', m: '249', l: '299' },
        { name: 'Country Feast Pizza', r: '189', m: '249', l: '299' },
    ];

    const nonVegPizzas = [
        { name: 'Tandoori Chicken Pizza', r: '199', m: '249', l: '399' },
        { name: 'Chicken Peri Peri', r: '199', m: '249', l: '399' },
        { name: 'BBQ Chicken Pizza', r: '199', m: '249', l: '399' },
        { name: 'Mix Veg Chicken', r: '199', m: '249', l: '399' },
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
                        src={MenuPizzaImg}
                        alt="Pizza"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent"></div>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold font-display text-center mb-4">
                    Our <span className="text-brand-orange">Pizzas</span>
                </h1>
                <div className="flex justify-center mt-8 mb-16">
                    <Link to="/order-now" className="bg-brand-orange text-white px-8 py-3 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-lg active:scale-95 text-sm md:text-base">Order Now</Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Veg Pizza Section */}
                    <div className="bg-white/5 rounded-2xl p-4 md:p-8 border border-white/10 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold font-display text-brand-orange">Veg Pizza</h2>
                            <div className="text-xs text-brand-orange/80 uppercase tracking-widest border border-brand-orange/30 px-3 py-1 rounded-full">Fresh & Cheesy</div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 text-brand-orange/80 uppercase text-xs md:text-sm tracking-wider">
                                        <th className="pb-2 md:pb-4 font-medium text-xs md:text-base">Item</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">R</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">M</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">L</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-gray-300">
                                    {vegPizzas.map((item, index) => (
                                        <tr key={index} className="group hover:bg-white/5 transition-colors">
                                            <td className="py-2 md:py-4 pr-2 md:pr-4 font-medium text-white group-hover:text-brand-orange transition-colors text-sm md:text-base">{item.name}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.r}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.m}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.l}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Non-Veg Pizza Section */}
                    <div className="bg-white/5 rounded-2xl p-4 md:p-8 border border-white/10 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold font-display text-brand-orange">Non-Veg Pizza</h2>
                            <div className="text-xs text-brand-orange/80 uppercase tracking-widest border border-brand-orange/30 px-3 py-1 rounded-full">Loaded & Juicy</div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 text-brand-orange/80 uppercase text-xs md:text-sm tracking-wider">
                                        <th className="pb-2 md:pb-4 font-medium text-xs md:text-base">Item</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">R</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">M</th>
                                        <th className="pb-2 md:pb-4 font-medium text-right text-xs md:text-base">L</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-gray-300">
                                    {nonVegPizzas.map((item, index) => (
                                        <tr key={index} className="group hover:bg-white/5 transition-colors">
                                            <td className="py-2 md:py-4 pr-2 md:pr-4 font-medium text-white group-hover:text-brand-orange transition-colors text-sm md:text-base">{item.name}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.r}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.m}</td>
                                            <td className="py-2 md:py-4 pl-2 md:pl-4 text-right font-mono text-brand-orange text-sm md:text-base">₹{item.l}</td>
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

export default MenuPizzaPage;
