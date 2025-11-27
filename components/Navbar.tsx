import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';

interface NavbarProps {
  onOpenBooking: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(".mobile-menu-item", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Treatments', href: '#services' },
    { name: 'Philosophy', href: '#about' },
    { name: 'Results', href: '#results' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-lumina-pink via-lumina-purple to-lumina-blue rounded-xl text-white shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
              <Sparkles size={20} fill="currentColor" />
            </div>
            <span className="text-2xl font-bold font-serif bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
              Lumina
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-600 hover:text-lumina-purple font-medium transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-lumina-pink to-lumina-blue group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <button 
              onClick={onOpenBooking}
              className="px-6 py-2.5 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-800 focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-xl p-6 flex flex-col space-y-4 min-h-screen h-screen">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="mobile-menu-item text-2xl font-serif text-slate-800 font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { setIsOpen(false); onOpenBooking(); }}
            className="mobile-menu-item w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-lumina-pink to-lumina-purple text-white font-bold text-lg shadow-lg"
          >
            Book Appointment
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;