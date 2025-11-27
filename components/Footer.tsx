import React from 'react';
import { Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Sparkles size={20} className="text-lumina-pink" />
            <span className="text-xl font-serif font-bold">Lumina</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-slate-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </div>
          
          <div className="mt-4 md:mt-0 text-slate-500 text-xs">
            © {new Date().getFullYear()} Lumina MedSpa. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
