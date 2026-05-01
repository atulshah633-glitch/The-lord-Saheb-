import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, User, X } from 'lucide-react';
import { breakingNews } from '../../data/mockData';
import { cn } from '../../lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['World', 'Politics', 'Business', 'Technology', 'Defence', 'Environment'];

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
    )}>
      {/* Top Utility Bar (Ticker) */}
      <div className="bg-stone-900 text-stone-100 text-xs py-1.5 px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-4 overflow-hidden whitespace-nowrap">
          <span className="font-bold flex-shrink-0 uppercase tracking-widest text-[#E11D48]">Breaking</span>
          <div className="flex space-x-8 animate-[scrolling_20s_linear_infinite]">
            {breakingNews.map((news, i) => (
              <span key={i} className="opacity-80 hover:opacity-100 cursor-pointer">{news}</span>
            ))}
          </div>
        </div>
        <div className="hidden md:flex space-x-4 text-stone-400">
          <Link to="#" className="hover:text-white transition">Newsletters</Link>
          <Link to="#" className="hover:text-white transition">Podcasts</Link>
          <Link to="#" className="hover:text-white transition">Events</Link>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between border-b border-stone-100">
        <div className="flex items-center">
          <button 
            className="p-2 -ml-2 text-stone-600 hover:text-stone-900 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link to="/" className="text-2xl md:text-3xl font-serif font-bold text-stone-900 tracking-tight">
            Global<span className="text-[#E11D48] italic">Chronicle</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-8 font-sans text-sm font-semibold text-stone-600">
          {categories.map((cat) => (
            <Link key={cat} to={`/category/${cat.toLowerCase()}`} className="hover:text-stone-900 transition-colors uppercase tracking-wide">
              {cat}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-stone-600 hover:text-stone-900 focus:outline-none">
            <Search size={20} />
          </button>
          <button className="hidden sm:flex text-stone-600 hover:text-stone-900 focus:outline-none">
            <User size={20} />
          </button>
          <button className="hidden sm:flex bg-stone-900 hover:bg-[#E11D48] text-white px-4 py-2 text-sm font-semibold rounded-none transition-colors">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 absolute w-full top-full left-0 z-40">
          <nav className="flex flex-col px-4 py-6 space-y-4 font-serif text-lg">
            {categories.map((cat) => (
              <Link 
                key={cat} 
                to={`/category/${cat.toLowerCase()}`} 
                className="text-stone-800 border-b border-stone-100 pb-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {cat}
              </Link>
            ))}
             <button className="mt-4 bg-[#E11D48] text-white px-4 py-3 text-sm font-sans font-bold w-full uppercase">
              Subscribe to Premium
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
// Add this to index.css or tailwind config for the ticker animation:
// @keyframes scrolling { from { transform: translateX(0); } to { transform: translateX(-50%); } }
