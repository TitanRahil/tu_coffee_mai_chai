import React from 'react';
import { Icons } from '../constants';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-0 bg-brand-gray flex flex-col md:flex-row scroll-mt-24">
      <div className="w-full md:w-1/2 min-h-[400px]">
        <iframe
          src="https://maps.google.com/maps?q=Tu+Coffee+Mai+Chai+Cafe,+Gayatri+Apartment,+Gali+No.+27-28,+Tughlakabad+Extension,+New+Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
          allowFullScreen={false}
          loading="lazy"
          title="Map Location"
          className="h-full min-h-[400px]"
        ></iframe>
      </div>

      <div className="w-full md:w-1/2 p-12 md:p-24 bg-brand-dark flex flex-col justify-center border-l border-white/5">
        <div className="flex items-center gap-3 text-brand-orange mb-6">
          <Icons.MapPin />
          <span className="uppercase tracking-widest font-bold text-sm">Find Us</span>
        </div>

        <h2 className="text-4xl font-bold text-white mb-6">Tughlakabad Ext</h2>
        <p className="text-gray-400 mb-8 text-lg">
          Located near Liferays Hospital. Look for the neon sign. We keep the chai hot while the city cools down.
        </p>

        <div className="space-y-4">
          <div>
            <h4 className="text-white font-bold mb-1">Address</h4>
            <p className="text-gray-400">Gali no. 27 & 28, Gayatri Appt, Tughlakabad Ext, New Delhi</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">Hours</h4>
            <p className="text-gray-400">Daily: 5:00 PM – 4:00 AM</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;