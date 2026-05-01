import React, { useState, useEffect } from 'react';
import { X, BellRing } from 'lucide-react';
import { cn } from '../../lib/utils';

export function StickySubscribe() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after scrolling down 500px or after 5 seconds
    const handleScroll = () => {
      if (window.scrollY > 500 && !isVisible) {
        setIsVisible(true);
      }
    };
    
    // Fallback timer
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border-2 border-[#E11D48] shadow-2xl p-6 transform transition-all duration-500 hover:-translate-y-1">
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 text-stone-400 hover:text-stone-900 transition"
      >
        <X size={20} />
      </button>
      
      <div className="flex items-start mb-4">
        <div className="bg-rose-100 p-2 rounded-full mr-4 text-[#E11D48]">
          <BellRing size={24} />
        </div>
        <div>
          <h4 className="font-serif font-bold text-lg text-stone-900 leading-tight mb-1">
            Stay Ahead of the Curve
          </h4>
          <p className="font-sans text-sm text-stone-600">
            Get exclusive analysis and breaking news sent straight to your inbox.
          </p>
        </div>
      </div>
      
      <div className="flex flex-col space-y-3">
        <input 
          type="email" 
          placeholder="Your email address" 
          className="w-full bg-stone-50 border border-stone-200 text-stone-900 px-4 py-2 text-sm focus:outline-none focus:border-[#E11D48]"
        />
        <button className="w-full bg-[#E11D48] hover:bg-rose-700 text-white font-bold py-2 text-sm uppercase tracking-wider transition">
          Subscribe Now
        </button>
        <div className="text-center font-sans text-[10px] text-stone-400 uppercase tracking-widest mt-2">
           No spam. Unsubscribe anytime.
        </div>
      </div>
    </div>
  );
}
