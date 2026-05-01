import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articleData } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';
import { Facebook, Twitter, Linkedin, Link2, MessageSquare, CheckCircle2, BookmarkPlus } from 'lucide-react';

export function ArticleView() {
  const { id } = useParams();
  const article = articleData.find(a => a.id === id) || articleData[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Generate mock JSON-LD for SEO
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": article.headline,
    "image": [article.imageUrl],
    "datePublished": article.publishedAt,
    "author": [{
        "@type": "Person",
        "name": article.author,
    }]
  };

  return (
    <div className="bg-white">
      {/* Inject JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
      {/* Progress Bar (Mock UI for scroll depth) */}
      <div className="fixed top-0 left-0 h-1 bg-[#E11D48] w-1/3 z-50"></div>
      
      <article className="max-w-[720px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        
        {/* Breadcrumb */}
        <div className="pb-6 font-sans text-xs font-bold uppercase tracking-widest text-[#E11D48] mb-6 border-b border-stone-200">
          <Link to="/" className="hover:text-stone-900 transition">Home</Link>
          <span className="mx-2 text-stone-300">/</span>
          <Link to={`/category/${article.category.toLowerCase()}`} className="hover:text-stone-900 transition">{article.category}</Link>
        </div>

        {/* Headings */}
        <h1 className="text-4xl md:text-5xl lg:text-[56px] font-serif font-bold text-stone-900 leading-[1.1] mb-6">
          {article.headline}
        </h1>
        <p className="text-xl md:text-2xl font-serif text-stone-600 mb-8 leading-snug">
          {article.snippet}
        </p>

        {/* Meta / Author block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-y border-stone-200 mb-10 gap-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-stone-200 rounded-full mr-4 flex-shrink-0"></div>
            <div>
              <div className="font-sans font-bold text-stone-900 flex items-center">
                {article.author}
                <CheckCircle2 size={14} className="ml-1 text-blue-500" />
              </div>
              <div className="font-sans text-xs text-stone-500 mt-0.5">
                {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • {article.readTime} min read
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition">
              <Twitter size={18} />
            </button>
            <button className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition">
              <Linkedin size={18} />
            </button>
            <button className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition">
              <Link2 size={18} />
            </button>
            <div className="w-px h-6 bg-stone-200 mx-2"></div>
            <button className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition">
              <BookmarkPlus size={18} />
            </button>
          </div>
        </div>

        {/* Lead Image */}
        <figure className="mb-12">
          <img src={article.imageUrl} alt={article.headline} className="w-full bg-stone-100 block" />
          <figcaption className="text-xs font-sans text-stone-500 mt-3 text-right">
            Image: Global Chronicle via Unsplash
          </figcaption>
        </figure>

        {/* AI TL;DR Block */}
        <div className="bg-stone-50 border border-stone-200 p-6 mb-12 relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-blue-600 mb-3 flex items-center">
             <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2"></span>
             AI Gen Summary
          </h3>
          <ul className="list-disc pl-5 font-sans space-y-2 text-stone-700 sm:text-lg">
            <li>The proposed initiatives mark a turning point for international cooperation, according to experts.</li>
            <li>Markets responded positively, with major indices closing up by 2.4%.</li>
            <li>Execution depends heavily on pending regulatory approvals across three continents.</li>
          </ul>
        </div>

        {/* Article Body Content */}
        <div className="prose prose-lg lg:prose-xl prose-stone font-serif max-w-none mb-12">
          <p className="text-2xl leading-relaxed first-letter:text-7xl first-letter:font-bold first-letter:text-stone-900 first-letter:mr-3 first-letter:float-left">
            Geneva — The international community watched closely today as key figures finalized what could be the most significant policy shift of the decade. The agreement, forged after weeks of intense negotiations, promises sweeping changes to the way cross-border trade and technology transfers are handled.
          </p>
          <p>
            "This isn't merely a minor adjustment," noted Dr. Aris Thorne, a senior fellow at the Global Policy Institute. "We are looking at a fundamental restructuring of incentives. For years, we've debated these frameworks, but to see consensus among historically opposing factions is unprecedented."
          </p>

          {/* Inline Ad space */}
          <div className="w-full h-32 md:h-64 bg-stone-100 my-10 flex items-center justify-center border border-stone-200 text-stone-400 font-sans text-xs uppercase tracking-widest">
            Inline Ad Placement
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">A Ripple Effect Across Markets</h2>
          <p>
            Immediately following the announcement, indices in London, New York, and Tokyo surged. Investor confidence, shattered by recent volatility, seems to have found a concrete floor. However, critics warn against absolute optimism.
          </p>
          <p>
            Detailed implementation plans remain vague, and local regulatory bodies in Several member states have indicated they will require significant domestic reviews before ratifying the treaty components. The timeline for these reviews could stretch into the next fiscal year.
          </p>
          <blockquote className="border-l-4 border-[#E11D48] pl-6 my-8 italic text-2xl text-stone-700">
            "The hard work doesn't end with a signature. It begins. Enforcing these transparent standards will test the resilience of our institutions."
          </blockquote>
          <p>
            A spokesperson for the coalition stated that working groups will commence immediately to draft the technical guidelines. 
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-stone-200 pb-12">
          <span className="px-3 py-1 bg-stone-100 text-stone-600 font-sans text-sm rounded-full cursor-pointer hover:bg-stone-200">Global Economy</span>
          <span className="px-3 py-1 bg-stone-100 text-stone-600 font-sans text-sm rounded-full cursor-pointer hover:bg-stone-200">Policy</span>
          <span className="px-3 py-1 bg-stone-100 text-stone-600 font-sans text-sm rounded-full cursor-pointer hover:bg-stone-200">Europe</span>
        </div>

        {/* Read Next Section */}
        <div>
          <h3 className="font-sans font-bold text-2xl mb-8 flex items-center">
            Read Next
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {articleData.filter(a => a.id !== article.id).slice(0,2).map(rec => (
               <div key={rec.id} className="group">
               <Link to={`/article/${rec.id}`}>
                 <div className="aspect-[3/2] overflow-hidden bg-stone-100 mb-3">
                   <img 
                     src={rec.imageUrl} 
                     alt={rec.headline} 
                     className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block"
                   />
                 </div>
                 <h4 className="font-serif font-bold text-lg text-stone-900 leading-tight mb-2 group-hover:text-stone-700 transition">
                   {rec.headline}
                 </h4>
               </Link>
             </div>
            ))}
          </div>
        </div>

      </article>
    </div>
  );
}
