import React from 'react';
// Asset imports correctly referenced from your directory structure
import RestaurantImg from './imgs/Modern_burger_restaurant_202601191717.jpeg';
import ChefImg from './imgs/Chef_flipping_burger_202601191719.jpeg';
import VibesImg from './imgs/Prompt__cinematic_202601242312.jpg';

const Perfection: React.FC = () => {
  const sections = [
    {
      title: "Crafted After Dark",
      description: <>Fresh. Intentional. Uncompromised.<br /><br />Every cup of coffee is brewed to order.<br />Every chai is prepared with patience — slow simmered, perfectly balanced.<br /><br />We don’t rush the process.<br />We don’t compromise on ingredients.<br /><br />Because late nights deserve quality, not shortcuts.</>,
      image: ChefImg,
      tag: "THE CRAFT"
    },
    {
      title: "Signature Blends",
      description: <>In-House. Distinct. Memorable.<br /><br />Our signature sauces and blends are crafted in-house, designed to deliver depth and balance in every bite and sip.<br /><br />Rich textures.<br />Layered flavors.<br />A finish that stays with you.<br /><br />It’s subtle, but you’ll notice the difference.</>,
      image: RestaurantImg,
      tag: "THE FLAVOR",
      reverse: true
    },
    {
      title: "The Night Belongs Here",
      description: <>Where Delhi Unwinds<br /><br />As the city quiets down, we come alive.<br /><br />From evening into the late hours, this is where conversations stretch longer, music feels better, and time slows down.<br /><br />A space for thinkers, dreamers, and night owls —<br />refined comfort, served after dark.</>,
      image: VibesImg,
      tag: "THE VIBE"
    }
  ];

  return (
    <section className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6">
        {sections.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col ${item.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 mb-32 last:mb-0`}
          >
            {/* Image Block: Utilizing object-cover for consistent aspect ratios */}
            <div className="w-full lg:w-1/2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-brand-orange/10 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="relative rounded-3xl w-full h-[300px] md:h-[500px] object-cover border border-white/5 shadow-2xl transition-all duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>

            {/* Text Block: Optimized for readability and contrast */}
            <div className="w-full lg:w-1/2 text-left">
              <span className="text-brand-orange font-black tracking-[0.4em] text-xs mb-4 block">
                {item.tag}
              </span>

              {/* Header: font-sans and font-black used to fix the unreadable text issue */}
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.05] uppercase tracking-tighter">
                {item.title}
              </h2>

              <div className="text-xl text-gray-400 font-normal leading-relaxed max-w-lg">
                {item.description}
              </div>

              <div className="mt-10 h-2 w-24 bg-brand-orange"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Perfection;