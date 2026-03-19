import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MENU_CATEGORIES } from '../constants';

const MenuPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-24 min-h-screen bg-brand-dark">
            <div className="container mx-auto px-6 py-12">
                <h1 className="text-5xl md:text-7xl font-bold text-white text-center mb-16 font-display">
                    Our <span className="text-brand-orange">Menu</span>
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {MENU_CATEGORIES.map((category) => (
                        <Link
                            key={category.id}
                            to={
                                category.id === 'grilled-chicken' ? '/menu/grilled-chicken' :
                                    category.id === 'biryani' ? '/menu/biryani' :
                                        category.id === 'mughlai' ? '/menu/mughlai' :
                                            category.id === 'burgers-fries' ? '/menu/burgers-fries' :
                                                category.id === 'pizza' ? '/menu/pizza' :
                                                    category.id === 'shakes' ? '/menu/shakes' :
                                                        category.id === 'mocktails' ? '/menu/mocktails' :
                                                            category.id === 'pasta' ? '/menu/pasta' :
                                                                category.id === 'sandwich' ? '/menu/sandwich' :
                                                                    category.id === 'maggie' ? '/menu/maggie' :
                                                                        category.id === 'momos' ? '/menu/momos' :
                                                                            category.id === 'chicken' ? '/menu/chicken' :
                                                                                category.id === 'desserts' ? '/menu/desserts' :
                                                                                    category.id === 'coffee' ? '/menu/coffee' :
                                                                                        category.id === 'chai' ? '/menu/chai' :
                                                                                            '#'
                            }
                            className="group cursor-pointer hover:scale-105 transition-transform duration-500 block"
                        >
                            <div className="relative aspect-square overflow-hidden mb-4 bg-brand-dark rounded-lg">
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 ease-out"
                                />
                                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-white/30 transition-all rounded-lg"></div>
                                {/* Label Text Overlay */}
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 to-transparent">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-brand-orange transition-colors font-display tracking-wide">
                                        {category.title}
                                    </h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MenuPage;
