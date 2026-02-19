import React from 'react';
import VibeImg from './imgs/Group_of_collegeage_202601191719.jpg';

const Vibe: React.FC = () => {
  return (
    <section id="vibe" className="relative h-screen flex items-center justify-center overflow-hidden scroll-mt-24">
      <div className="absolute inset-0">
        <img
          src={VibeImg}
          alt="Late night vibe"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-orange/20 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
          GOOD FRIENDS.<br />
          <span className="font-display text-brand-orange rotate-2 inline-block">LATE NIGHTS.</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed">
          The night doesn’t end when the bars close. It ends when the burger is gone.
          Come for the food, stay for the playlist.
        </p>
      </div>
    </section>
  );
};

export default Vibe;