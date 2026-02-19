import React, { useEffect } from 'react';
import Faq from '../components/Faq';

const FaqPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-brand-dark min-h-screen pt-24">
            <Faq />
        </div>
    );
};

export default FaqPage;
