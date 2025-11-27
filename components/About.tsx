import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgOverlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax Image Effect
      gsap.to(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        },
        y: -150,
        ease: "none"
      });

      // Background Gradient Movement
      gsap.to(bgOverlay.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        },
        yPercent: -20,
      });

      // Text Reveal
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 bg-slate-50 relative overflow-hidden">
      
      {/* Background Decor */}
      <div ref={bgOverlay} className="absolute inset-0 w-full h-[150%] bg-mesh opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div ref={textRef} className="lg:w-1/2 space-y-8">
            <h2 className="text-sm font-bold text-lumina-purple tracking-widest uppercase">Our Philosophy</h2>
            <h3 className="text-4xl md:text-6xl font-serif leading-tight text-slate-900">
              Science meets <br />
              <span className="text-gradient">Artistry</span>
            </h3>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                At Lumina, we believe that aesthetic enhancement should be subtle, sophisticated, and distinctly you. We reject the "one size fits all" approach in favor of bespoke treatment plans that celebrate your individuality.
              </p>
              <p>
                Founded by Dr. Elena Ross, a pioneer in non-surgical rejuvenation, our clinic merges clinical precision with a spa-like atmosphere to ensure your journey is as relaxing as it is transformative.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl font-bold text-lumina-pink">10+</div>
                <div className="text-sm text-slate-500 mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-lumina-blue">5k+</div>
                <div className="text-sm text-slate-500 mt-1">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-lumina-purple">15+</div>
                <div className="text-sm text-slate-500 mt-1">Awards Won</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative h-[600px] w-full rounded-[4rem] overflow-hidden shadow-2xl">
            <img 
              ref={imageRef}
              src="https://picsum.photos/seed/spa_relax/900/1200" 
              alt="Relaxing spa environment" 
              className="absolute inset-0 w-full h-[130%] object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-lumina-purple/20 to-transparent mix-blend-overlay"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;