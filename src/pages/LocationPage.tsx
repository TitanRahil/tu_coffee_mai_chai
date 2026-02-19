import React, { useEffect } from 'react';
import Location from '../components/Location';

const LocationPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-brand-dark min-h-screen pt-24 pb-12">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h1 className="text-5xl md:text-7xl font-bold text-white font-display mb-4">
                    Find <span className="text-brand-orange">Us</span>
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    We're late-night specialists. Come by when the rest of the city sleeps.
                </p>
            </div>
            <Location />
        </div>
    );
};

export default LocationPage;
