import Link from 'next/link';
import { fetchAPI } from '@/lib/api';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  // Fetch featured/latest posts from our Django backend
  // Note: in a real environment, we'd add error handling and revalidation
  let recentPosts = [];
  try {
    const data = await fetchAPI('/posts/');
    // Get up to 3 posts
    recentPosts = data.results?.slice(0, 3) || [];
  } catch (error) {
    console.error("Failed to fetch posts:", error);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-foreground">
              Engineering the <br/> 
              <span className="text-muted-foreground">Modern Web.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
              Hi, I'm Tushar. I'm a full-stack engineer and product designer. 
              This is my digital garden where I write about software architecture, UI/UX, and building scalable platforms.
            </p>
            <div className="flex items-center space-x-4">
              <Link 
                href="/blog" 
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2"
              >
                Read Essays
              </Link>
              <Link 
                href="/about" 
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-border bg-background hover:bg-muted hover:text-foreground h-10 px-8 py-2"
              >
                About Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Writing */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">Recent Writing</h2>
              <p className="text-muted-foreground mt-2">Latest thoughts and tutorials.</p>
            </div>
            <Link href="/blog" className="hidden md:flex items-center text-sm font-medium text-primary hover:underline hover:underline-offset-4">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPosts.length > 0 ? (
              recentPosts.map((post: any) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col h-full rounded-lg border border-border/50 bg-card p-6 transition-colors hover:border-border hover:bg-muted/50">
                  <div className="text-xs font-mono text-muted-foreground mb-4 flex items-center space-x-2">
                    <span>{new Date(post.published_at || post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span>•</span>
                    <span>{post.reading_time} min read</span>
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                    {post.excerpt || "Read more about this topic..."}
                  </p>
                  
                  {post.category && (
                    <div className="mt-auto pt-4 border-t border-border/50">
                      <span className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted">
                        {post.category.name}
                      </span>
                    </div>
                  )}
                </Link>
              ))
            ) : (
              <div className="col-span-3 py-12 text-center text-muted-foreground border border-dashed border-border rounded-lg">
                No essays published yet. Check back soon.
              </div>
            )}
          </div>
          
          <div className="mt-8 md:hidden">
            <Link href="/blog" className="flex items-center justify-center text-sm font-medium text-primary hover:underline hover:underline-offset-4">
              View all essays <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
