import { fetchAPI } from '@/lib/api';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  try {
    const { slug } = await params;
    const post = await fetchAPI(`/posts/${slug}/`);
    return {
      title: post.title,
      description: post.excerpt || `Read ${post.title} on Aureon.`,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: 'article',
        publishedTime: post.published_at,
        authors: [post.author?.username],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt,
      },
    };
  } catch (error) {
    return {
      title: 'Post Not Found',
    };
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  let post;
  
  try {
    const { slug } = await params;
    post = await fetchAPI(`/posts/${slug}/`);
  } catch (error) {
    console.error("Failed to fetch post:", error);
    notFound();
  }

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen pb-24">
      {/* Article Header */}
      <header className="pt-24 pb-12 border-b border-border/40 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to essays
          </Link>
          
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mb-6">
            {post.category && (
              <span className="rounded-full bg-primary/10 text-primary px-3 py-1 font-medium">
                {post.category.name}
              </span>
            )}
            <span className="flex items-center">
              <Calendar className="mr-1 h-3 w-3" />
              {new Date(post.published_at || post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center">
              <Clock className="mr-1 h-3 w-3" />
              {post.reading_time} min read
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            {post.title}
          </h1>
          
          {post.excerpt && (
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          )}

          {post.author && (
            <div className="flex items-center gap-x-4 pt-6 border-t border-border/40">
              {post.author.avatar ? (
                <img src={post.author.avatar} alt="" className="h-12 w-12 rounded-full bg-muted" />
              ) : (
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center font-bold text-lg text-muted-foreground">
                  {post.author.first_name?.[0] || post.author.username[0]}
                </div>
              )}
              <div>
                <p className="font-semibold text-foreground">
                  {post.author.first_name} {post.author.last_name}
                </p>
                <p className="text-sm text-muted-foreground">@{post.author.username}</p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Article Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl mt-12">
        <div className="prose prose-lg dark:prose-invert prose-headings:font-display prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80 prose-code:font-mono prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-muted prose-pre:border prose-pre:border-border max-w-none">
          {/* Note: In a real app we'd use a Markdown parser like react-markdown here */}
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
        
        {post.tags && post.tags.length > 0 && (
          <div className="mt-16 pt-8 border-t border-border/40">
            <h3 className="text-sm font-semibold text-foreground mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: any) => (
                <span key={tag.id} className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                  #{tag.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
