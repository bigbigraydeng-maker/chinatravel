export interface BlogPost {
  id: string;
  slug: string;
  /** In-site path of the page that should rank instead of this post. Sets the canonical tag and keeps the post out of the sitemap. */
  canonicalPath?: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  category: 'destination' | 'experience' | 'travel-tips' | 'culture';
  tags: string[];
  heroImage: string;
  /** Attribution line for heroImage, required for CC-licensed photos. Plain text, rendered on the hero. */
  heroImageCredit?: string;
  publishedAt: string;
  readTime: string;
  faqs?: { question: string; answer: string }[];
}
