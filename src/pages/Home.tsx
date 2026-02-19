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

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Features />
            <MenuGrid />
            <SignaturePicks />
            <Vibe />
            <Reviews />
            <Perfection />
            <Faq />
            <Location />
        </>
    );
};

export default Home;
