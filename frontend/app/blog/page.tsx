import Link from 'next/link';
import { fetchAPI } from '@/lib/api';

export default async function BlogIndex() {
  let posts = [];
  try {
    const data = await fetchAPI('/posts/');
    posts = data.results || [];
  } catch (error) {
    console.error("Failed to fetch posts:", error);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Essays
          </h1>
          <p className="text-xl text-muted-foreground">
            Long-form thoughts on software engineering, product design, and the modern web.
          </p>
        </header>

        <div className="space-y-12">
          {posts.length > 0 ? (
            posts.map((post: any) => (
              <article key={post.id} className="group relative flex flex-col items-start justify-between border-b border-border/40 pb-12 last:border-0">
                <div className="flex items-center gap-x-4 text-xs font-mono text-muted-foreground mb-4">
                  <time dateTime={post.published_at || post.created_at}>
                    {new Date(post.published_at || post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </time>
                  {post.category && (
                    <Link href={`/category/${post.category.slug}`} className="relative z-10 rounded-full bg-muted px-3 py-1.5 font-medium text-foreground hover:bg-muted/80 transition-colors">
                      {post.category.name}
                    </Link>
                  )}
                  <span>{post.reading_time} min read</span>
                </div>
                
                <div className="group relative">
                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {post.excerpt || "Click to read more..."}
                  </p>
                </div>
                
                {post.author && (
                  <div className="relative mt-8 flex items-center gap-x-4">
                    {post.author.avatar ? (
                      <img src={post.author.avatar} alt="" className="h-10 w-10 rounded-full bg-muted" />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
                        {post.author.first_name?.[0] || post.author.username[0]}
                      </div>
                    )}
                    <div className="text-sm leading-6">
                      <p className="font-semibold text-foreground">
                        <Link href={`/profile/${post.author.username}`}>
                          <span className="absolute inset-0" />
                          {post.author.first_name} {post.author.last_name}
                        </Link>
                      </p>
                      <p className="text-muted-foreground">@{post.author.username}</p>
                    </div>
                  </div>
                )}
              </article>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground border border-dashed border-border rounded-lg">
              No essays published yet. Check back soon.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
