import React from 'react';
import { Link } from 'react-router-dom';
import { articleData } from '../data/mockData';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function Home() {
  const heroArticle = articleData[0];
  const secondaryArticles = articleData.slice(1, 4);
  const trendingArticles = articleData.filter(a => a.trending);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner Ad Mock */}
      <div className="w-full h-24 bg-stone-200 mb-8 flex items-center justify-center text-stone-400 text-sm italic border border-stone-300">
        Advertisement
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-9">
          {/* Hero Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 border-b border-stone-200 pb-12">
            <div className="md:pr-6">
              <span className="text-[#E11D48] font-bold text-xs uppercase tracking-wider mb-2 block font-sans">{heroArticle.category}</span>
              <Link to={`/article/${heroArticle.id}`}>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight mb-4 hover:text-stone-700 transition">
                  {heroArticle.headline}
                </h1>
              </Link>
              <p className="text-stone-600 font-sans text-lg mb-6 leading-relaxed">
                {heroArticle.snippet}
              </p>
              <div className="flex items-center text-xs text-stone-500 font-sans font-medium uppercase tracking-wider">
                <span>By {heroArticle.author}</span>
                <span className="mx-2">•</span>
                <span>{formatDistanceToNow(new Date(heroArticle.publishedAt))} ago</span>
              </div>
            </div>
            <div>
              <Link to={`/article/${heroArticle.id}`}>
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img 
                    src={heroArticle.imageUrl} 
                    alt={heroArticle.headline} 
                    className="w-full h-full object-cover hover:scale-105 transition duration-700 block"
                  />
                </div>
              </Link>
            </div>
          </div>

          {/* AI Recommended Block */}
          <div className="bg-gradient-to-r from-stone-900 to-stone-800 text-white p-6 md:p-8 mb-12 shadow-inner">
            <div className="flex items-center justify-between mb-6 border-b border-stone-700 pb-4">
               <h3 className="font-serif font-bold text-xl md:text-2xl flex items-center">
                 <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-400 mr-3 animate-pulse"></span>
                 Personalized For You
               </h3>
               <span className="text-xs font-sans text-stone-400 uppercase tracking-widest hidden sm:block">Powered by Chronicle AI</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {articleData.slice(4, 6).map(article => (
                <div key={article.id} className="flex gap-4 group">
                  <Link to={`/article/${article.id}`} className="flex-1">
                    <span className="text-blue-400 font-bold text-[10px] uppercase tracking-wider mb-1 block">{article.category}</span>
                    <h4 className="font-serif font-bold text-lg leading-snug group-hover:text-blue-300 transition line-clamp-3">
                      {article.headline}
                    </h4>
                  </Link>
                  <Link to={`/article/${article.id}`} className="w-24 shrink-0">
                     <div className="aspect-square bg-stone-700 overflow-hidden rounded-sm">
                       <img src={article.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                     </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 border-b border-stone-200 pb-12">
            {secondaryArticles.map(article => (
              <div key={article.id} className="group">
                <Link to={`/article/${article.id}`}>
                  <div className="aspect-video overflow-hidden bg-stone-100 mb-4">
                    <img 
                      src={article.imageUrl} 
                      alt={article.headline} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block"
                    />
                  </div>
                  <span className="text-[#E11D48] font-bold text-xs uppercase tracking-wider mb-2 block font-sans">{article.category}</span>
                  <h3 className="text-xl font-serif font-bold text-stone-900 leading-snug mb-2 group-hover:text-stone-700 transition">
                    {article.headline}
                  </h3>
                  <div className="text-xs text-stone-500 font-sans font-medium">
                    {formatDistanceToNow(new Date(article.publishedAt))} ago
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Email Newsletter inline */}
          <div className="bg-stone-900 text-white p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8 max-w-lg">
              <h3 className="text-2xl font-serif font-bold mb-2">Unlock Global Insights</h3>
              <p className="text-stone-300 font-sans text-sm">Join 250,000+ professionals reading our daily briefing. Expert analysis on geopolitics and markets.</p>
            </div>
            <div className="w-full md:w-auto flex-1 max-w-md flex">
              <input type="email" placeholder="Enter your email" className="w-full bg-white text-stone-900 px-4 py-3 focus:outline-none rounded-none" />
              <button className="bg-[#E11D48] hover:bg-rose-700 font-bold px-6 py-3 transition">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-3">
          {/* Trending */}
          <div className="mb-10">
            <div className="flex items-center mb-6 pb-2 border-b-2 border-stone-900">
              <TrendingUp size={20} className="mr-2 text-[#E11D48]" />
              <h3 className="font-sans font-bold uppercase tracking-wider">Trending Now</h3>
            </div>
            <div className="space-y-6">
              {trendingArticles.map((article, idx) => (
                <div key={article.id} className="flex group">
                  <span className="text-4xl font-serif font-bold text-stone-200 mr-4 leading-none">{idx + 1}</span>
                  <div>
                    <span className="text-[#E11D48] text-[10px] font-bold uppercase tracking-wider mb-1 block">{article.category}</span>
                    <Link to={`/article/${article.id}`}>
                      <h4 className="font-serif font-bold text-stone-900 leading-snug group-hover:text-[#E11D48] transition">
                        {article.headline}
                      </h4>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Ad Mock */}
          <div className="w-full h-[600px] bg-stone-200 sticky top-24 flex items-center justify-center text-stone-400 text-sm italic border border-stone-300">
            Advertisement (300x600)
          </div>
        </div>

      </div>
    </div>
  );
}
