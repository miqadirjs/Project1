import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, Calendar, Clock, User, Mail, Sparkles } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const ctx = gsap.context(() => {
        gsap.fromTo(overlayRef.current, 
          { opacity: 0 }, 
          { opacity: 1, duration: 0.3 }
        );
        gsap.fromTo(modalRef.current, 
          { scale: 0.9, opacity: 0, y: 20 }, 
          { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.2)", delay: 0.1 }
        );
        gsap.from(".form-element", {
            y: 10, opacity: 0, stagger: 0.05, duration: 0.3, delay: 0.3
        });
      });

      return () => ctx.revert();
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
        {/* Overlay */}
        <div 
            ref={overlayRef} 
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
        ></div>

        {/* Modal Card */}
        <div 
            ref={modalRef}
            className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
        >
            {/* Header with decorative background */}
            <div className="relative h-32 bg-gradient-to-br from-lumina-purple via-lumina-pink to-lumina-rose p-8 flex items-center justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-lumina-blue/20 rounded-full blur-xl transform -translate-x-5 translate-y-5"></div>
                
                <div className="relative z-10 text-white">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                        <Sparkles size={20} className="text-white/80" />
                        Book Appointment
                    </h2>
                    <p className="text-white/80 text-sm mt-1">Start your journey to radiance</p>
                </div>

                <button 
                    onClick={onClose}
                    className="relative z-10 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Form */}
            <div className="p-8 space-y-5 bg-white">
                <div className="space-y-4">
                    <div className="form-element">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
                            <input type="text" placeholder="Jane Doe" className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-lumina-pink/50 text-slate-700 font-medium placeholder:text-slate-400 outline-none transition-all hover:bg-slate-100" />
                        </div>
                    </div>
                    
                    <div className="form-element">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                            <input type="email" placeholder="jane@example.com" className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-lumina-pink/50 text-slate-700 font-medium placeholder:text-slate-400 outline-none transition-all hover:bg-slate-100" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 form-element">
                        <div>
                             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Date</label>
                             <div className="relative">
                                <Calendar className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                <input type="date" className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-lumina-pink/50 text-slate-700 font-medium outline-none transition-all hover:bg-slate-100" />
                             </div>
                        </div>
                        <div>
                             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Time</label>
                             <div className="relative">
                                <Clock className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                <select className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-lumina-pink/50 text-slate-700 font-medium outline-none transition-all hover:bg-slate-100 appearance-none">
                                    <option>Morning</option>
                                    <option>Afternoon</option>
                                    <option>Evening</option>
                                </select>
                             </div>
                        </div>
                    </div>

                     <div className="form-element">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Treatment</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-lumina-pink/50 text-slate-700 font-medium outline-none transition-all hover:bg-slate-100">
                             <option>Select a service...</option>
                             <option>Botox & Anti-Wrinkle</option>
                             <option>Dermal Fillers</option>
                             <option>HydraFacial</option>
                             <option>Laser Treatments</option>
                             <option>Other / Consultation</option>
                        </select>
                    </div>
                </div>

                <div className="pt-2 form-element">
                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                        Confirm Booking Request
                    </button>
                </div>
                
                <p className="text-center text-xs text-slate-400 form-element">
                    We'll contact you to confirm your appointment time.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BookingModal;