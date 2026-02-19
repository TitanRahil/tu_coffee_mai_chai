import React from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <h3 className="text-brand-orange font-bold uppercase tracking-widest text-center mb-16">Locals Love Us</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white/5 p-8 border border-white/5 backdrop-blur-sm relative">
              <div className="text-brand-orange text-4xl font-serif absolute top-4 left-4 opacity-30">"</div>
              <p className="text-lg text-gray-300 italic mb-6 relative z-10 pt-4">
                {review.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-orange to-red-600"></div>
                <div>
                    <p className="text-white font-bold text-sm">{review.author}</p>
                    <div className="flex text-brand-orange text-xs gap-1">
                        {[...Array(review.rating)].map((_, i) => <span key={i}>★</span>)}
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;