import React from 'react';
import OrderForm from '../components/OrderForm';

const OrderNowPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-20 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter text-white mb-6 uppercase">Order <span className="text-brand-orange">Now</span></h1>
        <p className="text-white/70 mb-12 max-w-2xl text-lg">
          Hungry? Fill out the details below and we'll process your order right away.
        </p>

        <OrderForm />
      </div>
    </div>
  );
};

export default OrderNowPage;
