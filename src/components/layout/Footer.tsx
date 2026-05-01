import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 py-16 border-t-[8px] border-[#E11D48] mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="col-span-1 md:col-span-1 border-b md:border-b-0 border-stone-800 pb-8 md:pb-0">
            <Link to="/" className="text-3xl font-serif font-bold text-white tracking-tight block mb-6">
              Global<span className="text-[#E11D48] italic">Chronicle</span>
            </Link>
            <p className="text-sm text-stone-400 font-sans leading-relaxed mb-6">
              The premier source for international news, deep-dive analysis, and global insights. Delivering journalism without borders.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white transition"><Facebook size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white transition"><Instagram size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-white transition"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-sans font-bold uppercase tracking-wider text-xs mb-6">Sections</h4>
            <ul className="space-y-3 font-sans text-sm text-stone-400">
              <li><Link to="/category/world" className="hover:text-white">World</Link></li>
              <li><Link to="/category/politics" className="hover:text-white">Politics</Link></li>
              <li><Link to="/category/business" className="hover:text-white">Business</Link></li>
              <li><Link to="/category/tech" className="hover:text-white">Technology</Link></li>
              <li><Link to="/category/climate" className="hover:text-white">Climate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-sans font-bold uppercase tracking-wider text-xs mb-6">Company</h4>
            <ul className="space-y-3 font-sans text-sm text-stone-400">
              <li><Link to="#" className="hover:text-white">About Us</Link></li>
              <li><Link to="#" className="hover:text-white">Careers</Link></li>
              <li><Link to="#" className="hover:text-white">Ethics Policy</Link></li>
              <li><Link to="#" className="hover:text-white">Correction Log</Link></li>
              <li><Link to="#" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="bg-stone-900 p-6">
            <h4 className="text-white font-sans font-bold uppercase tracking-wider text-xs mb-2">The Daily Briefing</h4>
            <p className="text-xs text-stone-400 mb-4">Get the top stories of the day delivered straight to your inbox.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-stone-800 text-white px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#E11D48]"
              />
              <button className="bg-[#E11D48] text-white px-3 py-2">
                <Mail size={18} />
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 font-sans">
          <p>&copy; {new Date().getFullYear()} Global Chronicle Media Group. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
            <Link to="#" className="hover:text-white">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
