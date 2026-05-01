import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articleData } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';

export function Category() {
  const { slug } = useParams();
  
  // Basic mock filtering based on slug text matching broadly
  const articles = articleData.filter(a => a.category.toLowerCase().includes(slug || ''));
  const displayCategory = slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : 'Category';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      
      {/* Category Header */}
      <div className="border-b-4 border-stone-900 pb-6 mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight">
            {displayCategory}
          </h1>
        </div>
        <div className="hidden sm:block text-stone-500 font-sans text-sm font-semibold uppercase tracking-wider">
          {articles.length} stories available
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-3">
          {articles.length > 0 ? (
            <div className="space-y-12">
              {articles.map((article, i) => (
                <div key={article.id} className={`group grid grid-cols-1 md:grid-cols-3 gap-6 ${i !== articles.length - 1 ? 'border-b border-stone-200 pb-12' : ''}`}>
                  <div className="md:col-span-1">
                    <Link to={`/article/${article.id}`}>
                      <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                        <img 
                          src={article.imageUrl} 
                          alt={article.headline} 
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="md:col-span-2 flex flex-col justify-center">
                    <Link to={`/article/${article.id}`}>
                      <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 leading-snug mb-3 group-hover:text-[#E11D48] transition">
                        {article.headline}
                      </h2>
                    </Link>
                    <p className="text-stone-600 font-sans text-base leading-relaxed mb-4">
                      {article.snippet}
                    </p>
                    <div className="flex items-center text-xs text-stone-500 font-sans font-medium">
                      <span className="uppercase">{article.author}</span>
                      <span className="mx-2">•</span>
                      <span>{formatDistanceToNow(new Date(article.publishedAt))} ago</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="text-2xl font-serif text-stone-500">No stories found in this category.</h3>
              <p className="text-stone-400 mt-2 font-sans">Check back soon for updates.</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 border-t lg:border-t-0 pt-8 lg:pt-0">
           {/* Newsletter */}
           <div className="bg-stone-50 border border-stone-200 p-6 mb-10">
            <h4 className="font-sans font-bold uppercase tracking-wider text-sm mb-4 border-b pb-2">The {displayCategory} Brief</h4>
            <p className="text-stone-600 text-sm mb-4 leading-relaxed">
              Essential weekly updates mapped out by our global experts.
            </p>
            <input type="email" placeholder="Your email address" className="w-full border border-stone-300 px-3 py-2 mb-3 focus:outline-none focus:border-[#E11D48]" />
            <button className="w-full bg-stone-900 text-white font-bold text-sm py-2 hover:bg-[#E11D48] transition">Subscribe</button>
          </div>

          {/* Ad Space */}
          <div className="w-full h-[600px] bg-stone-100 flex items-center justify-center text-stone-400 text-xs italic tracking-widest border border-stone-200 sticky top-24">
            Ad Space
          </div>
        </div>
      </div>
    </div>
  );
}
