import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import MenuGrid from '../components/MenuGrid';
import SignaturePicks from '../components/SignaturePicks';
import Vibe from '../components/Vibe';
import Reviews from '../components/Reviews';
import Location from '../components/Location';
import Faq from '../components/Faq';
import Perfection from '../components/Perfection';
import OrderForm from '../components/OrderForm';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Features />
            <MenuGrid />
            <div className="container mx-auto px-6 md:px-20 py-12 lg:py-24 max-w-5xl">
                <OrderForm />
            </div>
            <SignaturePicks />
            <Vibe />
            <Reviews />
            <Perfection />
            <Faq />
            <div className="container mx-auto px-6 md:px-20 pb-12 lg:pb-24 max-w-5xl">
                <OrderForm />
            </div>
            <Location />
        </>
    );
};

export default Home;
