import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const location = useLocation();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled
      ? 'bg-black py-3 border-white/20 shadow-2xl'
      : 'bg-black py-5 border-white/10'
      }`}>
      <div className="container mx-auto px-4 md:px-20 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Link
            to="/"
            onClick={handleLogoClick}
            className={`text-2xl md:text-3xl font-display font-bold tracking-tighter transition-all duration-300 ${scrolled ? 'text-brand-orange scale-95' : 'text-white'
              }`}
          >
            TCMC
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-[0.2em] uppercase text-white/90">
          <Link to="/menu" className="hover:text-brand-orange transition-colors relative group">
            Menu
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
          </Link>
          <Link to="/vibe" className="hover:text-brand-orange transition-colors relative group">
            Vibe
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
          </Link>
          <Link to="/location" className="hover:text-brand-orange transition-colors relative group">
            Location
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
          </Link>
          <Link to="/faq" className="hover:text-brand-orange transition-colors relative group">
            FAQ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
          </Link>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <Link
            to="/order-now"
            className="bg-brand-orange text-white px-3 py-1.5 md:px-5 md:py-2 text-[10px] md:text-xs font-black uppercase tracking-tighter hover:bg-white hover:text-black transition-all duration-300 shadow-lg active:scale-95 whitespace-nowrap"
          >
            Order Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-brand-orange transition-colors flex items-center p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              // Using a simple X SVG inline if Icon not available, or assume Icons.Close/Menu exists now
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu-overlay"
        className={`fixed inset-0 !bg-black z-[9999] transition-transform duration-500 md:hidden flex flex-col ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        style={{ backgroundColor: '#000000' }}
      >
        {/* Mobile Menu Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-white/10">
          <Link to="/" onClick={(e) => { setMobileMenuOpen(false); handleLogoClick(e); }} className="text-3xl font-display font-bold tracking-tighter text-white">
            TCMC
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white hover:text-brand-orange transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        {/* Mobile Menu Content */}
        <div className="flex-1 flex flex-col items-center justify-center gap-8 pb-20">
          <div className="flex flex-col items-center gap-10">
            <Link to="/menu" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-black uppercase tracking-[0.2em] text-white hover:text-brand-orange transition-colors">
              Menu
            </Link>
            <Link to="/vibe" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-black uppercase tracking-[0.2em] text-white hover:text-brand-orange transition-colors">
              Vibe
            </Link>
            <Link to="/location" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-black uppercase tracking-[0.2em] text-white hover:text-brand-orange transition-colors">
              Location
            </Link>
            <Link to="/faq" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-black uppercase tracking-[0.2em] text-white hover:text-brand-orange transition-colors">
              FAQ
            </Link>
          </div>

          <div className="w-16 h-px bg-white/20 my-2"></div>

          <Link
            to="/order-now"
            onClick={() => setMobileMenuOpen(false)}
            className="w-64 py-4 border border-white/20 text-white font-bold uppercase tracking-[0.2em] text-center hover:bg-white hover:text-black transition-all duration-300"
          >
            Order Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;