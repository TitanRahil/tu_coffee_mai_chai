import React, { useState } from 'react';
import { Icons } from '../constants';

const FAQ_DATA = [
  {
    q: "Do you use fresh ingredients?",
    a: "Yes. Every beverage and food item is prepared fresh to order. We do not rely on pre-made bases or frozen shortcuts. Quality and consistency are central to our kitchen."
  },
  {
    q: "Do you offer vegetarian options?",
    a: "Absolutely. We offer a range of vegetarian selections across beverages and food. Vegan-friendly customisations may be available for select items upon request."
  },
  {
    q: "What are your operating hours?",
    a: "We are open daily from 5:00 PM to 4:00 AM. Timings may occasionally vary due to special events or circumstances. You’re welcome to call ahead to confirm before visiting."
  },
  {
    q: "Do you have group-friendly seating?",
    a: "Yes. We welcome small groups and late-night gatherings. Seating is arranged to accommodate both intimate conversations and group hangouts."
  },
  {
    q: "Do you accept reservations?",
    a: "We primarily operate on a walk-in basis. For larger groups or special occasions, you may contact us in advance to check availability."
  },
  {
    q: "Is your meat halal-certified?",
    a: "Yes, all meat served at our café is sourced from halal-certified suppliers."
  },
  {
    q: "Is parking available nearby?",
    a: "Street parking is generally available around the café. Availability may vary during peak hours, especially late at night."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-left mb-16">
          <span className="text-brand-orange uppercase tracking-[0.3em] font-bold text-xs mb-2 block">Service & Ingredients</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white font-display uppercase italic">FAQs</h2>
        </div>

        <div className="grid gap-4">
          {FAQ_DATA.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-500 rounded-xl border ${openIndex === index
                  ? 'bg-brand-orange border-brand-orange shadow-[0_0_30px_rgba(255,77,0,0.3)]'
                  : 'bg-white/5 border-white/10 hover:border-brand-orange/50'
                }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-6 px-8 flex justify-between items-center text-left"
              >
                <span className={`text-xl md:text-2xl font-bold tracking-tight uppercase ${openIndex === index ? 'text-black' : 'text-white'
                  }`}>
                  {item.q}
                </span>
                <div className={`transform transition-transform duration-500 ${openIndex === index ? 'rotate-180 text-black' : 'text-brand-orange'
                  }`}>
                  <Icons.ArrowDown />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="px-8 pb-8">
                  <p className={`text-lg leading-relaxed font-medium ${openIndex === index ? 'text-black/80' : 'text-gray-400'
                    }`}>
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;