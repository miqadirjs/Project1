import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Syringe, Sparkles, Zap, Fingerprint, Droplet, Eraser, Layers, Activity, Sun, Scan, ArrowRight, Plus } from 'lucide-react';
import { ServiceItem } from '../types';

gsap.registerPlugin(ScrollTrigger);

const services: ServiceItem[] = [
  {
    id: 1,
    title: "Botox & Anti-Wrinkle",
    description: "Smooth fine lines and prevent wrinkles with precision injections for a refreshed look.",
    icon: "Syringe",
    price: "$12/unit"
  },
  {
    id: 2,
    title: "Dermal Fillers",
    description: "Restore volume to lips, cheeks, and jawline for natural-looking enhancement.",
    icon: "Sparkles",
    price: "From $650"
  },
  {
    id: 3,
    title: "Laser Hair Removal",
    description: "Permanent reduction of unwanted hair for silky smooth skin year-round.",
    icon: "Zap",
    price: "From $100"
  },
  {
    id: 4,
    title: "HydraFacial",
    description: "Deeply cleanse, extract, and hydrate skin with medical-grade serums.",
    icon: "Droplet",
    price: "From $199"
  },
  {
    id: 5,
    title: "Microneedling",
    description: "Collagen induction therapy to improve texture, reduce pores, and firm skin.",
    icon: "Eraser",
    price: "From $350"
  },
  {
    id: 6,
    title: "Chemical Peels",
    description: "Exfoliating treatments to reveal brighter, smoother, and more even skin.",
    icon: "Layers",
    price: "From $150"
  },
  {
    id: 7,
    title: "Skin Brightening",
    description: "Targeted protocols to reduce pigmentation and achieve a radiant complexion.",
    icon: "Sun",
    price: "From $250"
  },
  {
    id: 8,
    title: "Body Contouring",
    description: "Non-invasive fat reduction (CoolSculpting) and body sculpting.",
    icon: "Fingerprint",
    price: "Consultation"
  },
  {
    id: 9,
    title: "Laser Resurfacing",
    description: "Renew skin texture and tone by addressing sun damage and aging signs.",
    icon: "Scan",
    price: "From $500"
  },
  {
    id: 10,
    title: "Acne Treatments",
    description: "Specialized care to clear active acne and smooth out post-acne scarring.",
    icon: "Activity",
    price: "Consultation"
  }
];

const getIcon = (name: string, className: string) => {
  const props = { size: 32, className };
  switch (name) {
    case 'Syringe': return <Syringe {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'Fingerprint': return <Fingerprint {...props} />;
    case 'Droplet': return <Droplet {...props} />;
    case 'Eraser': return <Eraser {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'Sun': return <Sun {...props} />;
    case 'Scan': return <Scan {...props} />;
    default: return <Sparkles {...props} />;
  }
};

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal Loop Animation
      // We are duplicating the list, so moving -50% creates a seamless loop
      tweenRef.current = gsap.to(sliderRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 40, 
        ease: "linear",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    gsap.to(tweenRef.current, { timeScale: 0, duration: 0.5 });
  };

  const handleMouseLeave = () => {
    gsap.to(tweenRef.current, { timeScale: 1, duration: 0.5 });
  };

  // Duplicate the array to ensure seamless looping
  const loopedServices = [...services, ...services];

  return (
    <section id="services" ref={containerRef} className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-slate-50 opacity-50 pointer-events-none"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-b from-lumina-purple/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16 text-center">
        <span className="inline-block py-1 px-4 rounded-full bg-white border border-lumina-purple/20 text-lumina-purple text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
          World Class Care
        </span>
        <h2 className="text-4xl md:text-6xl font-serif text-slate-900">
          Our <span className="text-gradient">Expertise</span>
        </h2>
        <p className="mt-4 text-slate-500 max-w-2xl mx-auto text-lg">
          Explore our comprehensive range of aesthetic treatments designed to enhance your natural beauty.
        </p>
      </div>

      {/* Fluid Scrolling Container */}
      <div className="w-full overflow-hidden" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <div ref={sliderRef} className="flex w-max cursor-grab active:cursor-grabbing">
          {loopedServices.map((service, index) => (
            <div 
              key={`${service.id}-${index}`} 
              className="flex-shrink-0 w-[85vw] sm:w-[45vw] lg:w-[20vw] px-3 transition-opacity duration-300"
            >
              <div className="group h-[480px] bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-lumina-purple/10 transition-all duration-500 relative flex flex-col justify-between overflow-hidden hover:-translate-y-2">
                
                {/* Hover Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-lumina-light to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Top Content */}
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-lumina-purple group-hover:to-lumina-pink transition-all duration-500 shadow-inner group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-3">
                    {getIcon(service.icon, "text-slate-400 group-hover:text-white transition-colors duration-300")}
                  </div>

                  <h3 className="text-2xl font-serif font-medium text-slate-800 mb-3 group-hover:text-lumina-purple transition-colors duration-300 leading-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 group-hover:text-slate-600 transition-colors">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Content / Button */}
                <div className="relative z-10 pt-6 border-t border-slate-100 group-hover:border-slate-200/50 transition-colors">
                  <button className="w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 font-medium text-sm flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                    <span>Learn More</span>
                    <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Decorative Blob */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-tr from-lumina-pink/20 to-lumina-purple/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Progress Bar / Decor */}
      <div className="max-w-7xl mx-auto px-4 mt-12 flex justify-center">
         <div className="w-24 h-1 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-lumina-purple to-lumina-pink w-1/2 animate-pulse"></div>
         </div>
      </div>

    </section>
  );
};

export default Services;
