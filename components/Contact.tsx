import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const shape1 = useRef<HTMLDivElement>(null);
  const shape2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.to(shape1.current, {
        y: 100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5
        }
      });
      
      gsap.to(shape2.current, {
        y: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      });

      // Form Reveal
      gsap.from(formRef.current, {
        y: 100,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Blurs Parallax */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div ref={shape1} className="absolute top-20 left-10 w-[500px] h-[500px] bg-lumina-pink/5 rounded-full blur-[80px]"></div>
          <div ref={shape2} className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-lumina-blue/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={formRef} className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row ring-1 ring-slate-100">
          
          {/* Info Side */}
          <div className="lg:w-2/5 bg-slate-900 text-white p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
            {/* Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-lumina-purple to-lumina-pink opacity-20 rounded-bl-[100%]"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-lumina-blue to-lumina-cyan opacity-20 rounded-tr-[100%]"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-serif mb-6">Get in Touch</h3>
              <p className="text-slate-400 mb-10">Ready to start your journey? Schedule a consultation today.</p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-white/10 text-lumina-pink"><MapPin size={20} /></div>
                  <div>
                    <p className="font-medium text-white">Visit Us</p>
                    <p className="text-slate-400 text-sm">123 Radiance Blvd, Suite 400<br/>Beverly Hills, CA 90210</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-white/10 text-lumina-blue"><Phone size={20} /></div>
                  <div>
                    <p className="font-medium text-white">Call Us</p>
                    <p className="text-slate-400 text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-white/10 text-lumina-purple"><Mail size={20} /></div>
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <p className="text-slate-400 text-sm">hello@luminamedspa.com</p>
                  </div>
                </div>
                 <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-white/10 text-white"><Clock size={20} /></div>
                  <div>
                    <p className="font-medium text-white">Hours</p>
                    <p className="text-slate-400 text-sm">Mon-Sat: 9am - 7pm<br/>Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex space-x-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-lumina-pink transition-colors cursor-pointer text-sm">IG</div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-lumina-blue transition-colors cursor-pointer text-sm">FB</div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-lumina-purple transition-colors cursor-pointer text-sm">TW</div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-12 lg:p-16">
            <h3 className="text-2xl font-serif text-slate-800 mb-8">Send us a message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-lumina-purple focus:ring-2 focus:ring-lumina-purple/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-lumina-purple focus:ring-2 focus:ring-lumina-purple/20 outline-none transition-all" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-lumina-purple focus:ring-2 focus:ring-lumina-purple/20 outline-none transition-all" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">Service of Interest</label>
                <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-lumina-purple focus:ring-2 focus:ring-lumina-purple/20 outline-none transition-all text-slate-600">
                  <option>Consultation</option>
                  <option>Injectables (Botox/Filler)</option>
                  <option>Laser Treatments</option>
                  <option>Facials</option>
                  <option>IV Therapy</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-lumina-purple focus:ring-2 focus:ring-lumina-purple/20 outline-none transition-all"></textarea>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-lumina-pink via-lumina-purple to-lumina-blue text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;