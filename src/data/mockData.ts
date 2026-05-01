export interface Article {
  id: string;
  headline: string;
  snippet: string;
  content?: string; // HTML or markdown ideally, simple string here
  category: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  readTime: number;
  trending?: boolean;
}

export const articleData: Article[] = [
  {
    id: "1",
    headline: "Global Markets Rally as New Economic Policies Take Effect",
    snippet: "Investors showed renewed optimism today as central banks enacted a coordinated policy update aimed at stabilizing global tech and manufacturing sectors.",
    category: "Business",
    author: "Elena Rostova",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
    readTime: 6,
    trending: true,
    content: "Full content here..."
  },
  {
    id: "2",
    headline: "Advancements in Quantum Computing Reach a Critical Milestone",
    snippet: "Scientists report a major breakthrough in error correction, bringing commercial quantum computers one step closer to reality.",
    category: "Technology",
    author: "Dr. James Chen",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop",
    readTime: 8,
  },
  {
    id: "3",
    headline: "Unprecedented Climate Agreement Signed by 50 Nations",
    snippet: "In a historic summit, world leaders pledged concrete timelines to reduce ocean plastics by 80% over the next decade.",
    category: "Environment",
    author: "Sarah Jenkins",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
    readTime: 5,
    trending: true,
  },
  {
    id: "4",
    headline: "New Diplomatic Talks Open in Geneva Regarding AI Regulations",
    snippet: "The proposed framework seeks to balance innovation with safety, drawing mixed reactions from industry giants and watchdog groups.",
    category: "Politics",
    author: "Omar Al-Fayed",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=2070&auto=format&fit=crop",
    readTime: 7,
  },
  {
    id: "5",
    headline: "Next-Gen Aerospace Defense Systems Deployed in Eastern Europe",
    snippet: "NATO allies confirm the operational status of a new multi-layered defense shield, amid shifting geopolitical tensions.",
    category: "Defence",
    author: "Maria Kovač",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1544829728-e5cb9eedc20e?q=80&w=2070&auto=format&fit=crop",
    readTime: 4,
    trending: true,
  },
  {
    id: "6",
    headline: "Tech Giants Consolidate Efforts for Sustainable AI Infrastructure",
    snippet: "Facing electricity shortages, major technology firms are investing heavily in nuclear and geothermal energy.",
    category: "Technology",
    author: "Liam O'Connor",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    readTime: 9,
  }
];

export const breakingNews = [
  "Central banks announce surprise rate cut.",
  "SpaceX successfully lands largest payload orbit.",
  "New global treaty on cybersecurity drafted in Paris."
];
