import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Syringe, Sparkles, Zap, Droplet, Fingerprint } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickServices = [
  { name: "Botox", icon: Syringe },
  { name: "Fillers", icon: Sparkles },
  { name: "Laser", icon: Zap },
  { name: "Facials", icon: Droplet },
  { name: "Body", icon: Fingerprint },
];

interface HeroProps {
  onOpenBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const bgShape1 = useRef<HTMLDivElement>(null);
  const bgShape2 = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        skewY: 7
      })
      .from(subtitleRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
      .from(".hero-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=0.6")
      .from(imageRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
      }, "-=1.2");

      // Grid Animation
      gsap.from(".quick-service-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 1,
        ease: "power2.out"
      });

      // Continuous Floating Animations
      gsap.to(blobRef.current, {
        rotate: 360,
        scale: 1.1,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Scroll Parallax for Background Shapes
      gsap.to(bgShape1.current, {
        yPercent: 50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to(bgShape2.current, {
        yPercent: -30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5
        }
      });

      // Mouse Parallax
      const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        gsap.to(imageRef.current, {
          x: x * -1,
          y: y * -1,
          duration: 1,
          ease: "power2.out"
        });
        
        gsap.to(".floating-shape", {
          x: x * 2,
          y: y * 2,
          duration: 1.5,
          ease: "power2.out"
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-20">
      
      {/* Wavy Background Shape */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-lumina-light to-purple-50 rounded-bl-[150px] md:rounded-bl-[250px] overflow-hidden -z-20 transform origin-top-left">
         {/* Parallax Background Layers inside the shape */}
        <div ref={bgShape1} className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-gradient-to-bl from-lumina-cyan/10 to-lumina-purple/10 rounded-full blur-[100px] opacity-70"></div>
        <div ref={bgShape2} className="absolute top-[30%] -left-[10%] w-[500px] h-[500px] bg-gradient-to-tr from-lumina-pink/10 to-lumina-rose/10 rounded-full blur-[80px] opacity-70"></div>
        <div ref={blobRef} className="absolute top-[20%] right-[10%] w-[700px] h-[700px] bg-gradient-to-br from-lumina-pink/5 via-lumina-purple/5 to-transparent rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/50 shadow-sm hero-btn">
              <span className="w-2 h-2 rounded-full bg-lumina-pink animate-pulse"></span>
              <span className="text-sm font-medium text-slate-600 tracking-wide uppercase">Fresh & Radiant</span>
            </div>
            
            <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight text-slate-900">
              Redefine <br />
              <span className="text-gradient">
                Your Glow
              </span>
            </h1>
            
            <p ref={subtitleRef} className="text-lg md:text-xl text-slate-600 max-w-md leading-relaxed">
              Experience the perfect fusion of medical expertise and artistic vision. A fresh approach to modern aesthetics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 hero-btn">
              <button 
                onClick={onOpenBooking}
                className="px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center space-x-2 group"
              >
                <span>Book Consultation</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-800 border border-slate-200 rounded-full font-medium hover:bg-white transition-all hover:-translate-y-1">
                View Treatments
              </button>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="relative h-[600px] hidden lg:block perspective-1000">
             <img 
               ref={imageRef}
               src="https://picsum.photos/seed/medspa_fresh/800/1000" 
               alt="Radiant skin" 
               className="relative w-full h-full object-cover rounded-[3rem] shadow-2xl z-10"
               style={{ 
                 clipPath: 'inset(0 round 3rem)',
                 transformStyle: 'preserve-3d'
               }}
             />
             
             {/* Floating Badge */}
             <div className="absolute bottom-10 -left-10 z-20 bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl floating-shape border border-white/60">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl font-bold text-gradient">4.9</div>
                  <div className="text-sm text-slate-600 leading-tight">
                    Average Rating<br/>
                    <span className="text-yellow-500">★★★★★</span>
                  </div>
                </div>
             </div>

             {/* Decorative Elements */}
             <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-lumina-cyan to-lumina-blue rounded-full opacity-80 blur-xl floating-shape" style={{animationDelay: '1s'}}></div>
          </div>

        </div>

        {/* 5 Column Feature Grid (New Addition) */}
        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8 md:mt-0 relative z-20">
          {quickServices.map((service, idx) => (
            <div 
              key={idx} 
              className="quick-service-card bg-white/50 backdrop-blur-md border border-white/60 p-4 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="mb-2 p-2 rounded-full bg-white group-hover:bg-gradient-to-r group-hover:from-lumina-pink group-hover:to-lumina-purple transition-all duration-300">
                <service.icon size={20} className="text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">{service.name}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Hero;