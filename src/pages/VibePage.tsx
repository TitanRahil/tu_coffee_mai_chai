import React, { useEffect } from 'react';
import Vibe from '../components/Vibe';
import Perfection from '../components/Perfection';
import Reviews from '../components/Reviews';

const VibePage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-brand-dark min-h-screen">
            <Vibe />
            <Perfection />
            <Reviews />
        </div>
    );
};

export default VibePage;
